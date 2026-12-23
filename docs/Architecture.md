# VibeStack codebase design

Prototype module design for v1, based on [the PRD](PRD.md) and [design system](Design.md). The prototype uses Astro, TypeScript and Tailwind CSS.

## Recommendation

Recommendation generation lives in a pure module that accepts questionnaire answers and returns a complete pathway. Rendering, clipboard access and printing remain outside it. The interface and tests exercise the same rules without a browser or server.

## Modules and interfaces

Astro renders the page shell and questionnaire at build time. The browser script handles interaction and imports the pure recommendation module. Tailwind is integrated through Astro’s Vite configuration.

### Recommendation

```ts
generatePathway(answers)
```

The interface accepts complete answers from the questionnaire and validates their values. It imports the catalog from `src/catalog.ts`. The result contains the tool map, agent team, primary and free combinations, skill guidance, build steps, prompts, explanations and an estimated time range. It also includes warnings for limitations or conflicting answers. The same inputs produce the same result. No network access, clock reads or browser state are needed.

The prototype selects builders using experience, time and budget rules. Requested features determine backend guidance, and compatible resources produce reuse notes. A larger catalog may require the ranking rules described in the PRD.

### Catalog

Catalog entries in `src/catalog.ts` describe tool types, pricing notes, limits, vendor links and last-checked dates. The interface displays the review date and flags entries older than 90 days. Tests check required fields and source URLs.

### Questionnaire state

The UI owns editable answers and the answers used for the last result. Initialize the PRD defaults. Generate on the button click and mark an existing result out of date when answers change. Suggest editable features on project-type changes. Keep answers in memory for the current page only.

### Result presentation

Render the six sections from the returned result in PRD order. Use shared formatting for copyable prompts and file trees so the displayed and copied text agree. Browser-specific clipboard handling provides text selection and a manual-copy message on failure. Print styles preserve all sections and expand content needed in the printout.

## Test seams

- Test the recommendation interface across experience, budget and weekly-hour combinations, with additional feature and resource cases. Assert stable ordering, review independence, free-path limitations and explanations.
- Test catalog validation with valid and invalid records and broken references.
- Test the questionnaire through its visible controls for defaults, regeneration and stale notices.
- Test copy failure, keyboard operation and print output in a browser. Check responsive layouts and both themes against Design.md.

## Decisions still open

The PRD interview has outstanding questions about feature conflicts, stale catalog entries, anonymous analytics, essential skills and starter-prompt placeholders. The prototype uses provisional rules for these areas. It has no analytics.
