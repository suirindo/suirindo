#!/usr/bin/env node
// 公開の更新ファイルに、新しく統合されたプルリクエストと集計基準日を書き込む。
//
// 使い方: node refresh-updates.mjs <updates.json>
// 公開リポジトリの自動更新でもこのファイルをそのまま使うので、Node.js の標準機能だけで書く。
// 検索は GitHub CLI（gh）に任せる。認証も gh が行い、このファイルは秘密の値を読まない。
// 人が書く項目（items・pending・remove・checkedOn）は変えない。
import { execFile } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

/** サイトに入っている一覧と同じ検索条件。 */
export const BASE_QUERY =
  'is:pr is:merged is:public author:suirindo -user:suirindo -user:netsujo-inc -repo:cryptuon/talent -repo:esploro-group/talent -repo:local-llm-net/talent';
/** この日以降に統合されたものを集める。それより前は、サイトに入っている一覧にある。 */
export const SINCE = '2026-12-25';

const PAGE_SIZE = 100;
/** GitHub の検索が返せる上限。 */
const SEARCH_LIMIT = 1000;

/** 失敗したときは gh が0以外で終わり、ここで例外になる。 */
async function requestWithGh(path) {
  const { stdout } = await promisify(execFile)('gh', ['api', path], { maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(stdout);
}

export async function searchMerged(request = requestWithGh) {
  const query = encodeURIComponent(`${BASE_QUERY} merged:>=${SINCE}`);
  const found = [];
  let total = 0;
  for (let page = 1; page === 1 || found.length < total; page += 1) {
    const body = await request(`search/issues?q=${query}&sort=created&order=asc&per_page=${PAGE_SIZE}&page=${page}`);
    if (body.incomplete_results) throw new Error('GitHubの検索結果が途中まで。更新しない');
    if (!Array.isArray(body.items) || !Number.isInteger(body.total_count)) throw new Error('GitHubの検索結果の形が違う');
    total = body.total_count;
    if (total > SEARCH_LIMIT) throw new Error(`検索の上限${SEARCH_LIMIT}件を超えた。SINCE を進める`);
    if (body.items.length === 0 && found.length < total) throw new Error('GitHubの検索結果の件数が合わない');
    for (const item of body.items) {
      const repo = String(item.repository_url).replace('https://api.github.com/repos/', '');
      const mergedAt = item.pull_request?.merged_at;
      if (!mergedAt) throw new Error(`統合日が無い: ${repo}#${item.number}`);
      found.push({ mergedAt, repo, number: item.number, title: String(item.title).trim() });
    }
  }
  return found;
}

/** 日本時間の今日。 */
export function todayInJapan(now = new Date()) {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** 記録済みのものは消さず、新しい検索結果を足す。同じ番号は新しい題名にする。 */
export function mergeUpdates(current, found, today) {
  const byId = new Map();
  for (const entry of [...current.mergedPullRequests, ...found]) byId.set(`${entry.repo}#${entry.number}`.toLowerCase(), entry);
  const mergedPullRequests = [...byId.values()].sort(
    (a, b) => b.mergedAt.localeCompare(a.mergedAt) || a.repo.localeCompare(b.repo) || a.number - b.number,
  );
  return { ...current, asOf: today, mergedPullRequests };
}

async function main(file) {
  if (!file) throw new Error('使い方: node refresh-updates.mjs <updates.json>');
  const current = JSON.parse(await readFile(file, 'utf8'));
  const next = mergeUpdates(current, await searchMerged(), todayInJapan());
  await writeFile(file, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`集計基準日 ${next.asOf}／${SINCE}以降の統合 ${next.mergedPullRequests.length}件（前回 ${current.mergedPullRequests.length}件）`);
}

// 最上位で await すると、試験から読み込めない。
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv[2]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
