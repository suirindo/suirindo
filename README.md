# Tomohiro Iida

**Founder & CEO at Netsujo — Building trustworthy infrastructure for AI agents.**

I work at the intersection of AI engineering, software development, and entrepreneurship.

My current focus is making autonomous AI systems more accountable, verifiable, and useful in real-world operations.

## Current Focus

- AI Agent Governance & AgentOps
- AI Safety, Authorization & Verification
- Multi-Agent Orchestration
- Open Source Infrastructure
- AI & Web3 Business Development

## Selected Open-Source Work

Much of this work asks one question: what happens when software fails but reports success, or does the same job twice?

**Fixes we wrote, merged upstream**

- **[Microsoft fabric-cicd](https://github.com/microsoft/fabric-cicd/pull/1262)**: A folder that could not be read led to deployed items being deleted. The run now stops before anything is changed.
- **[Google Cloud Scion](https://github.com/GoogleCloudPlatform/scion/pull/8263)**: Auth token files were readable by other users. They are now readable by their owner only.
- **[ShedLock](https://github.com/lukas-krecan/ShedLock/pull/4017)**: With Amazon S3 storage, a server whose lock had expired could cut short another server's lock.

**Problems we reported, fixed by the projects and released**

- **[AWS Powertools for Lambda (TypeScript)](https://github.com/aws-powertools/powertools-lambda-typescript/pull/6196)**: A stale run could erase a newer run's record. Fixed in v2.39.0.
- **[LangGraph4j](https://github.com/langgraph4j/langgraph4j/issues/558)**: AI agent sessions could not be reopened past about 20 MB of saved state. Fixed in v1.9.17.
- **[SeaweedFS](https://github.com/seaweedfs/seaweedfs/issues/14622)**: A failed rebuild erased the last good backup. Fixed in 4.60.
- **[MikroORM](https://github.com/mikro-orm/mikro-orm/issues/9032)**: A mistyped migration name rolled back every migration. Fixed in v7.2.17.

**Guidance**

- **[OWASP AI Exchange](https://github.com/OWASP/www-project-ai-security-and-privacy-guide/pull/347)**: We wrote guidance and a test for checking an AI agent's action against the task a person approved.

These links show work merged or acted on upstream. They are not endorsements or customer relationships. The [full record](https://netsujo.jp/en/works/open-source) lists our merged pull requests. If you need this kind of work on your own software, [contact Netsujo](https://netsujo.jp/en/contact).

## Featured Project — Agent Role Contracts (ARC)

An open-source, model-agnostic checker for declared agent roles, task scope, review separation, and handoffs.

ARC helps detect contradictions before dispatch. Runtime authorization and execution remain the responsibility of the host system.

- [GitHub Repository](https://github.com/suirindo/agent-role-contracts)
- [Three-Minute Demo](https://github.com/suirindo/agent-role-contracts#quick-start--three-minutes)
- [Failure Lab & Community Discussion](https://github.com/suirindo/agent-role-contracts/issues/134)
- [npm Package](https://www.npmjs.com/package/@netsujo/agent-role-contracts)

## What We're Building at Netsujo

- **Agent Role Contracts** — Verifiable declarations for AI agent workflows.
- **Netsujo SIGNAL** — B2B web sales infrastructure.
- **AI Engineering & Consulting** — Connecting emerging technologies with real business needs.

## Research & Collaboration

I'm interested in reproducible failure cases, independent verification, agent security, and practical interoperability between AI systems.

Counterexamples and constructive technical discussions are always welcome.

## Connect

[Website](https://netsujo.jp/en) · [Netsujo GitHub](https://github.com/netsujo-inc) · [Technical Articles](https://netsujo.jp/en/tech-blog) · [DEV Community](https://dev.to/suirindo) · [Contact](https://netsujo.jp/en/contact)
