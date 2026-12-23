# VibeStack: Product Requirements Document

**Version:** 1.1 (draft)
**Date:** December 23, 2026
**Design reference:** Design.md
**Status:** For review

## 1. Summary

VibeStack is a website that shows people how to start building software with vibe coding, which means describing what you want to an AI agent and letting it write the code. Many people want to build something but do not know which tools exist, which are free, which suit their level, which AI agent is best for which job, or where to begin.

The user answers a short questionnaire. VibeStack then returns a personalized pathway: the tools to use, the agent combination that fits them, the skills to add before prompting, a planning file structure, and a step-by-step plan with copy-ready prompts. VibeStack guides the user. It does not generate or host the user's app.

## 2. Problem

- Beginners do not know the vibe coding tool landscape, and marketing pages rarely compare tools fairly.
- AI agents are strong at different things, such as planning, writing code, debugging, or building interfaces. Users do not know which agent to use for which task.
- Users who prompt before setting up a spec, rules, and tests often end up with messy, hard-to-fix code.
- Free options exist, but their limits are unclear, and users often discover them only after they hit a wall.

## 3. Goals and Non-Goals

### Goals

1. Give a first-time user a complete, understandable starting pathway in under five minutes.
2. Explain the tool landscape in plain language, with free and paid options clearly labeled.
3. Recommend the agent combination most likely to produce good code for this user, and explain why.
4. Tell the user which skills to add now and which can wait.
5. Give a starter folder structure and copy-ready prompts the user can use right away.

### Non-Goals (v1)

- User accounts, saved profiles, or sign-in.
- Building, hosting, or deploying the user's app.
- Live price tracking. VibeStack links to vendor pricing and states that prices change.
- Sponsored placement. Recommendations follow published rules only.
- Languages other than English.

## 4. Target Users

| Persona | Experience | Typical goal | Primary need |
|---|---|---|---|
| Complete beginner | Has never coded | Build a simple site or personal tool | A no-code path with clear steps and free options |
| Curious learner | Can read code, has built small things | Build a web app or dashboard | A balanced setup that teaches the process |
| Experienced developer | Writes code professionally | Build faster with agents | A terminal or multi-agent setup with review steps |
| Budget-limited builder | Any level, no spare money | Build without paying for tools | Free-tier paths, with limits stated honestly |

## 5. User Journey

1. **Start.** The user reads a short explanation of vibe coding and clicks Get my stack.
2. **Answer.** The user completes the questionnaire (Section 6.1).
3. **Review.** The user works through the six result sections in order (Section 6.2).
4. **Build.** The user follows the pathway, copying prompts and setting up skills as they go.
5. **Revisit.** The user can change an answer and regenerate the result. Answers are not stored in v1.

## 6. Functional Requirements

### 6.1 Step 1: Questionnaire

Each question has a plain-language label and a short example.

- **FR-1:** Project type: landing or portfolio page, web app with user accounts, internal tool or dashboard, online store, or AI-powered app.
- **FR-2:** Coding experience: none, some (can read code and fix small things), or experienced developer.
- **FR-3:** Monthly development-tool budget in USD: free only, up to $20, over $20 to $100, or over $100. Hosting and usage charges are outside this budget.
- **FR-4:** Time available per week: a few hours, 10–19 hours, 20–35 hours, or 36+ hours.
- **FR-5:** Features needed: user login, saved data, payments, AI features.
- **FR-6:** Resources already owned: GitHub account, domain name, Stripe account, Supabase account, AI API key, team of two or more.
- **FR-7:** Every question has a default, so a user can get a result with one click. Defaults are a beginner landing page, free budget, a few hours per week, and no selected features or resources. Changing project type suggests typical features that remain editable.
- **FR-8:** Conflicting answers show a short explanation and the pathway adapts, for example by recommending a backend for payments. Results generate on click. After answers change, keep the previous result visible with an out-of-date notice until the user regenerates it.

### 6.2 Result: Six Sections, in This Order

**FR-9 (Step 2, Tool map).** The recommended builder and a free alternative. Each entry shows what it is good at, who it suits, and what it costs. Free-tier limits are stated.

**FR-10 (Step 3, Agent team).** A table with one row per task: planning and design thinking, writing the main code, reviewing and debugging, and building the interface. Each row shows the recommended agent, why it fits this task, and whether it is free or paid. Agents are matched to the user's answers, not ranked in the abstract.

**FR-11 (Step 4, Recommended combination).** Show one primary combination and one free combination. Each includes:
- Which tools and agents to use.
- Why this combination is likely to produce good code for this user.
- A second model or agent to review code, because one model reviewing its own output tends to miss errors.

**FR-12 (Step 5, Skills to add).** Each skill is marked essential now or can wait, with a one-line explanation of why it matters. Skills covered include:
- A project spec skill, which turns an idea into a one-page spec.
- A rules file (AGENTS.md or CLAUDE.md), which every agent reads before working.
- A test skill, so features are tested before they are marked done.
- A security review skill, for login, data access, input handling, and secrets.
- A frontend design skill, for consistent interfaces.
- A git workflow skill, which commits each working feature.

**FR-13 (Step 6, Starter folder).** A file tree with one line per file or folder. It is a planning scaffold for the build process, not the final application structure. It includes the spec, decisions log, progress notes, saved prompts, tests, an environment example file, and ignore rules.

**FR-14 (Step 7, Pathway).** Numbered steps, each with a short explanation and, where relevant, a copy-ready prompt:
1. Write the spec.
2. Generate the first version, with screens working before data or login.
3. Add data and login, or polish the design if no backend is needed.
4. Add payments or AI features, or test with real users.
5. Deploy, check environment variables, and run a security pass.

The pathway ends with a starter prompt that includes the user's project type, features, and chosen backend, with placeholders for their own description and core screens.

### 6.3 Recommendation Rules

- **FR-15:** No coding experience gets a no-code builder as the primary recommendation. Some experience gets an AI code editor. Experienced users with 10 or more hours per week get a terminal agent. Experienced users with less time get an AI code editor.
- **FR-16:** For free-only users, prefer a free primary stack where possible. Show a distinct compatible free alternative and its limits, or explain when none exists. If no verified free combination meets all requested features, show the closest free path and explain its limits.
- **FR-17:** Every primary combination includes a different model or agent for review, ideally from a different provider.
- **FR-18:** Projects that need login, saved data, payments, or AI features get a backend recommendation. Static projects do not.
- **FR-19:** Prefer resources the user already owns when compatible and within budget. For example, an existing Stripe account is used in test mode during the build.
- **FR-20:** Every recommendation includes a "why this fits you" line that refers to the user's answers.
- **FR-21:** Show a transparent estimated time range to a first working version based on project scope and weekly hours.
- **FR-22:** The same answers always produce the same result. Rank qualifying stacks by feature fit, then budget, then owned resources, then a documented stable order.

### 6.4 Copy and Print

- **FR-23:** Prompts and file structures can be copied with one click. If clipboard access is blocked, the text is selected and the user is told to copy it manually.
- **FR-24:** The result can be printed or saved as a PDF with a layout that keeps all six sections.

### 6.5 Content Management

- **FR-25:** Tool names, agent details, pricing notes, and free-tier notes are stored in one content file, separate from the page logic.
- **FR-26:** Each tool and agent entry records the date it was last checked. Entries older than 90 days are flagged for review.

## 7. Content Requirements

- Every price or free-tier statement includes "check current pricing on the vendor's site."
- No tool is labeled the best. Each entry describes what the tool is good at and who it suits.
- Security guidance appears in every result: never place API keys in prompts or browser code, and review login and payment code before launch.
- Terms such as agent, skill, rules file, and spec are explained the first time they appear.

## 8. Experience Requirements

- **Layout:** Desktop shows the questionnaire and result side by side. On tablet and mobile, the result appears below the questionnaire.
- **Visual system:** Follows Design.md. The accent color appears only in hero callouts. Primary CTAs use the primary blue.
- **Motion:** Follows Design.md timings. Disabled under reduced-motion settings.
- **Voice:** Plain language, sentence case for descriptions, no unexplained jargon.

## 9. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Performance | First meaningful paint under 2 seconds on a mid-range laptop over typical broadband. Result generation under 300 ms on the client. |
| Accessibility | WCAG 2.1 AA. Contrast meets Design.md in light and dark modes. The questionnaire is fully keyboard operable, and chip selections announce their state to screen readers. |
| Privacy | No answers are sent to a server in v1. Any analytics are optional and record no answer content. |
| Reliability | A clear message appears if scripts fail to load. Results are deterministic. |
| Compatibility | Current Chrome, Edge, Firefox, and Safari, on desktop and mobile. |
| Security | Strict Content Security Policy. No inline eval. External scripts pinned to specific versions. |
| Maintainability | Rules and tool data live in content files, separate from page code. |

## 10. Quality and Verification

- **Rule tests:** Automated tests cover every combination of experience, budget, and time, and confirm the expected builder, alternative, and agent team.
- **Content review:** Each entry is checked against the vendor's site before release and at each 90-day review.
- **Usability testing:** Five to eight people from each persona complete the journey while thinking aloud. Results are recorded before the next release.
- **Accessibility audit:** Automated checks, plus a manual keyboard and screen-reader pass on the questionnaire and result.
- **Visual regression:** Snapshots at desktop, tablet, and mobile widths in both themes.

## 11. Success Metrics

| Metric | Target after 90 days |
|---|---|
| Started questionnaires that reach the result | 70% or higher |
| Median time from landing to result | Under 3 minutes |
| Result views where a prompt or folder structure is copied | 40% or higher |
| Beginner usability tasks completed without help | 80% or higher |
| Critical accessibility issues at release | 0 |
| Tool and agent entries reviewed within 90 days | 100% |

## 12. Dependencies and Assumptions

- Fonts (Plus Jakarta Sans, Inter, JetBrains Mono) are self-hosted.
- The tool and agent catalog covers tools that can be verified at review time. It is not exhaustive.
- Vendors may change free tiers and prices at any time, which is why each entry shows its last-checked date.

## 13. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Tool information goes out of date | Users make poor decisions | Last-checked dates, 90-day reviews, visible pricing notes |
| Perceived vendor bias | Loss of trust | Published rules, no sponsored placement, neutral descriptions |
| Users follow advice without understanding it | Poor or insecure code | Term explanations, security guidance in every result, review steps in the pathway |
| Results feel generic | Low perceived value | "Why this fits you" lines that reference the user's answers |
| Results are too long | Abandonment | Six sections in a fixed order, with collapsible detail |

## 14. Open Questions

1. Which languages come after English?

### Product decisions

- Beginners and experienced developers have equal priority. Adapt guidance to experience.
- Explain conflicting answers and adapt the pathway so users still receive a result.
- Generate results when the user clicks Get my stack. After changing answers, users click again to regenerate.
- Keep v1 stateless across page refreshes.
- Explain AI agents briefly in context.
- The project maintainer manually reviews the catalog every 90 days.
- For free-only users, use free tiers in the primary stack wherever possible.
- The questionnaire budget covers development tools. Hosting and usage charges are outside that budget.
- Recommend a backend or server functions for payments and AI features to protect secrets and handle transactions.
- Estimate time using transparent ranges based on project scope and weekly hours.
- Printing or saving as PDF is sufficient for v1. Separate downloads can wait.
- Prefer resources the user already owns when compatible and within budget.
- Show Recommended combination as a separate result section after Agent team.
- Default to a beginner landing page, free budget, a few hours per week, and no selected features or resources.
- Suggest typical features when the project type changes, then let users edit them.
- If no verified free combination meets the requested features, show the closest free path and explain its limits.
- Independent review uses a different model or agent, ideally from a different provider.

## 15. Milestones

1. PRD and design sign-off.
2. Tool and agent content file drafted and verified.
3. Questionnaire and rules engine complete, with automated rule tests.
4. Six result sections, copy actions, and print layout complete.
5. Accessibility audit and usability testing passed.
6. Launch, then the first 90-day content review.
