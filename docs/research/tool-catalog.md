# Tool and agent catalog research

Checked 2026-12-23. Vendor terms and availability can change. For every price or free tier below, check current pricing on the vendor's site. USD monthly prices unless indicated. Development subscriptions exclude hosting, payment processing and model API usage unless explicitly included.

## Builders and editors

| Tool | Fit and capabilities | Cost and limits | Official sources |
| --- | --- | --- | --- |
| Lovable | Browser-based prompt-to-app builder for beginners. Useful for web interfaces and apps with built-in Cloud or connected backend. Export/sync through Git integration. | Free has 5 daily build credits, up to 30 per month. Credits vary by task. Paid Pro starts around $25/month; verify billing cadence and current tier. Cloud and AI usage have separate allowances. | [Plans](https://docs.lovable.dev/introduction/subscription-plans), [pricing](https://lovable.dev/pricing), [Git sync](https://docs.lovable.dev/integrations/git-sync) |
| Replit Agent | Browser workspace with agent planning, edits, execution and testing. Suitable for users wanting an integrated runtime. | Starter is no longer available to new builders as of November 2026. Existing Starter has limited Free Mode; full autonomous build requires Core or Pro. Eligible new users may get a 3-day Core trial. Do not promise a permanent free path. Paid usage and publishing can incur charges. | [Starter](https://docs.replit.com/billing/plans/starter-plan), [Agent](https://docs.replit.com/features/agent/overview), [pricing](https://replit.com/pricing) |
| Cursor | Candidate editor for learners comfortable inspecting code. Recheck product availability before recommending. | Pricing links redirected to Grok documentation and pricing during Firecrawl verification. Cursor-specific prices and allowances remain unverified. | [Documentation link](https://docs.cursor.com/account/pricing), [pricing link](https://cursor.com/pricing) |
| GitHub Copilot in VS Code | Editor assistance, chat and agent mode. Good for learners who want to inspect changes in a familiar editor. | Free includes limited agents and automatic model selection. Current plans describe an AI credit allowance. Pro is $10/month. Verify current allowances before release. | [Plans](https://docs.github.com/en/copilot/get-started/plans), [pricing](https://github.com/features/copilot/plans) |

## Planning, coding and review agents

| Agent | Suggested use | Cost and limits | Official sources |
| --- | --- | --- | --- |
| OpenAI Codex | Terminal and IDE coding agent for repository edits, tests and planning. Ask for a plan before edits. | ChatGPT Free includes limited Codex desktop access subject to rollout; Plus $20/month includes CLI, IDE and web access. API-key sessions are separately billed. Check account usage for remaining allowance. | [Pricing](https://learn.chatgpt.com/docs/pricing), [Codex](https://developers.openai.com/codex/) |
| Claude Code | Terminal agent that reads repositories, edits files and runs commands. Useful for implementation or a separate review of another provider's changes. | Claude Pro $20 monthly includes Claude Code; Free chat is limited and does not include Claude Code. Max starts at $100/month. Console/API use is separately metered. | [Overview](https://code.claude.com/docs/en/overview), [pricing](https://claude.com/pricing), [costs](https://code.claude.com/docs/en/costs) |
| GitHub Copilot code review | Reviews pull requests and suggests fixes. Use as an additional reviewer when the implementation uses another provider. Human verification remains necessary. | Available on paid Copilot plans; review consumes AI credits and can consume Actions minutes. Organization policies can affect access. Free Copilot does not include standard PR code review. | [Review availability](https://docs.github.com/en/copilot/concepts/agents/code-review), [review billing](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review) |

A second provider is a useful independence heuristic, not a guarantee of correctness. For free review, paste a redacted diff into a different provider's free chat and request specific issues and tests. Free chat may lack repository access and has variable limits. For example, [Claude Free](https://claude.com/pricing) has usage limits and [ChatGPT Free](https://learn.chatgpt.com/docs/pricing) has limited Codex access. Never paste secrets or private code without permission. Copilot Free auto-selects models, so it cannot guarantee a different model.

## Backend options

| Option | Fit and capabilities | Cost and limits | Official sources |
| --- | --- | --- | --- |
| Supabase | Hosted Postgres, authentication, file storage and edge functions. Good for relational app data and server-side endpoints. Enable row-level security and test access rules. | Free lists 50,000 monthly active users, 1 GB file storage and 5 GB egress plus 5 GB cached egress. Projects pause after one week inactive. Pro starts at $25/month plus possible usage charges. Database and project limits need further verification. | [Pricing](https://supabase.com/pricing), [security](https://supabase.com/docs/guides/database/postgres/row-level-security) |
| Firebase | Authentication, document database and server functions for Google ecosystem projects. | Spark no-cost with product-specific quotas, no payment method. Phone authentication and App Hosting require billing; Blaze is usage-based. Firestore daily free quotas and product availability vary. Check pricing for each service and set budgets. | [Pricing](https://firebase.google.com/pricing), [Firestore quotas](https://firebase.google.com/docs/firestore/quotas) |
| Stripe | Payment processor to add to a backend for checkout and webhooks. Use sandbox test transactions while building. Requires server-side secrets and webhook verification. | US standard domestic card pricing lists 2.9% + $0.30 per successful transaction. Rates vary by region and method. Original processing and currency conversion fees are not returned on refunds. | [Pricing](https://stripe.com/pricing), [testing](https://docs.stripe.com/testing), [webhooks](https://docs.stripe.com/webhooks) |

## Candidate combinations

- Beginner static site: Lovable Free, then review exported changes with a separate free chat. Credit limits may interrupt a build. A compatible free alternative is VS Code with Copilot Free, with more manual setup and editing.
- Learner web app: Copilot Free in VS Code with Supabase Free, reviewed using Claude Free on a redacted diff. Cursor remains an unverified alternative pending a pricing and availability check. Account for separate hosting costs.
- Experienced developer: Codex CLI with Plus for implementation and Claude Code with Pro for review. Combined subscriptions are about $40/month before taxes or usage. For a free alternative, use Copilot Free for limited editor work and Claude Free for manual diff review. Neither free quota guarantees completion.
- Payment or AI app: use server functions for Stripe or model API calls. API usage and transaction costs are separate from development-tool budget. Free development access does not guarantee free production operation.

These are proposed matches, not measured quality rankings. Validate access, model availability, quotas and regional pricing before release. Recheck entries every 90 days. Do not store API keys in prompts or browser code. Review login, authorization, payment and input handling before launch.
