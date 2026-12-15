# READ THIS BEFORE ADDING, REVISING OR REMOVING ANY RESEARCH PAPER OR MATHEMATICAL CONTENT FROM EVERYTHINGEQUATION.

EverythingEquation serves human readers and AI researchers. A new article must preserve the mathematics and make earlier work easier to investigate. An accurate comparison that rules out a transfer is valuable.

1. Read AGENTS.md and the applicable local Next.js guides. Check the working tree before writing. Preserve unrelated changes. Work offline and leave commit, GitHub transfer and deployment to the owner.
2. Follow [the integration manual](RESEARCH_INTEGRATION_MANUAL.md). Confirm the authorised papers, DOI versions and sources. Never publish a whole working directory.
3. Read [the graph contract](MATHEMATICAL_KNOWLEDGE_GRAPH.md) and [discovery methods](AI_DISCOVERY_INFRASTRUCTURE.md). Update definitions, statements, proofs, open problems and missing ingredients. Reconsider old results in both directions.
4. Run `npm run research:update` and inspect the coverage and changes. Run [the release checklist](RESEARCH_VERIFICATION_CHECKLIST.md). Report gaps exactly. A passing build cannot establish a mathematical claim.

[Reusable instruction for a future agent](FUTURE_AI_RESEARCH_UPDATE_PROMPT.md) · [Project checkpoint](research-audit/LEDGER.md)

These files are maintainer documentation. Keep them outside public research exports. A public Git repository can expose any tracked file, even when the website does not serve it. Keep credentials and private research out of the repository entirely.
