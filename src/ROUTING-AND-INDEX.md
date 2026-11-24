# src/ routing and index

Written 24 Nov 2026. Pointers only. 36 files plus this one. Sizes are bytes; FLAG marks a file over 12,000, so open the named part, not the whole file. Nothing else in this folder was changed by the tidy that wrote this file.

| Task | Read | Skip | Use |
|---|---|---|---|
| Build a new explainer | `../HOW-TO-SHIP-AN-EXPLAINER.md` step 4, the matching treatment in `../treatments/`, `explainer-shared/index.ts` | the big hand-built comps (`StackExplainer.tsx`, `FormatExplainer.tsx`, `TreatmentExplainer.tsx`) unless copying one | remotion-best-practices; register in `Root.tsx` |
| Build a chapter or workshop video | `explainer-shared/intro-chapter.tsx`, one existing `WorkshopVideo0*.tsx` and its scene folder | the explainers, the Loom walkthroughs | the `makeIntroChapter` factory |
| Change spine values (canvas, fonts, colours, SFX bookends, beds) | `explainer-shared/tokens.ts`, `explainer-shared/constants.ts`, `explainer-shared/audio-beds.ts` | every composition file | `../docs/SOURCE-OF-TRUTH.md`, the TL;DR spine section |
| Change a composition's default props or mixer levels | `Root.tsx`, the entry for that composition only (FLAG) | the other compositions | Studio Props panel, `npm run dev` |
| Change a Loom walkthrough | `LoomWalkthrough.tsx`, the Loom entries in `Root.tsx` | everything else | none |
| Rework an SSL 2026 piece | `Ssl2026Timelapse.tsx`, `PipelineProofDemo16.tsx` or `RetechShowcase45.tsx` (FLAG) | everything else | the newest entry of `../MASTER-LOG.md` |
| Regenerate the SFX constants | nothing here | `explainer-shared/sfx-library.ts` (generated, do not hand-edit) | hand to `../scripts/` (`../scripts/sfx/shortlist-to-code.ts`) |

Every row: scrub in Studio (`npm run dev`) before any render; render through the `npm run render:*` scripts in `../package.json`.

| File or folder | Bytes | Last changed | Does |
|---|---|---|---|
| `Root.tsx` | 15,168 FLAG | 2026-05-11 | Registers all 21 compositions and their default props |
| `index.ts` | 228 | 2024-04-27 | Remotion entry point |
| `StackExplainer.tsx` | 55,957 FLAG | 2026-05-01 | Example: multi-scene stack explainer |
| `FormatExplainer.tsx` | 43,430 FLAG | 2026-04-29 | Example: cinematic event opener |
| `TreatmentExplainer.tsx` | 30,195 FLAG | 2026-05-01 | Example: three-layer treatment explainer |
| `ClaudeUiWorkflowExplainer.tsx` | 9,971 | 2026-05-02 | Explainer for the claude-ui-workflow repo; SSL 2026 giveaway |
| `ClaudeVideoEditingFlowExplainer.tsx` | 12,463 FLAG | 2026-05-03 | Explainer for the claude-video-editing-flow repo |
| `ClaudeCodeToolsWindows.tsx` | 11,484 | 2026-04-29 | Claude Code tools on Windows tutorial |
| `LoomWalkthrough.tsx` | 4,845 | 2026-05-04 | Shared component for the five Loom walkthroughs |
| `PipelineProofDemo16.tsx` | 7,791 | 2026-05-09 | SSL 2026 stage demo |
| `RetechShowcase45.tsx` | 12,780 FLAG | 2026-05-09 | SSL 2026 stage demo |
| `Ssl2026Timelapse.tsx` | 11,538 | 2026-05-11 | SSL 2026 day timelapse v3, the last build |
| `WorkshopIntroCh03.tsx`, `WorkshopIntroCh05.tsx` | 2,377 and 4,519 | 2026-04-26 | Workshop chapter intros |
| `WorkshopOverview.tsx` | 3,675 | 2026-04-27 | Workshop overview video |
| `WorkshopVideo01TheSetup.tsx`, `WorkshopVideo02TheSystem.tsx`, `WorkshopVideo03TheToolkit.tsx` | 4,582, 3,863 and 3,773 | 2026-04-26 | Workshop videos 1 to 3 |
| `explainer-shared/` | 10 files, 48,902 | 2026-05-02 | Shared kit: tokens, constants, components, timeline, metadata, beds, chapter factory, SFX constants |
| `compositions/` | 1 file, 10,219 | 2026-04-29 | `compositions/UmbrellaTutorial.tsx` |
| `workshop-intro-ch05/`, `workshop-overview/`, `workshop-video-01-the-setup/`, `workshop-video-02-the-system/` | 7 files, 53,509 | 2026-04-27 | Scene components for the workshop videos |
