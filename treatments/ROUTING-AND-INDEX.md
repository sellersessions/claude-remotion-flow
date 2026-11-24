# treatments/ routing and index

Written 24 Nov 2026. Pointers only. 3 treatment docs plus this one. Sizes are bytes; none is over 12,000.

| Task | Read | Skip | Use |
|---|---|---|---|
| Write a treatment for a new video | `../HOW-TO-SHIP-AN-EXPLAINER.md` step 1, `treatment-explainer-vo.md` as the model | the other two treatments | none; then hand to `../scripts/` for voiceover |
| Change the script of an existing video | that video's `<slug>-vo.md`, then its `../scripts/voice/<slug>.config.json` | the other treatments | `generate-vo.ts --dry-run` before regenerating |
| Check what a shipped video was meant to do | that video's `<slug>-vo.md` | `../src/` | none |

Every row: the treatment comes before any composition code (`../CLAUDE.md`).

| File | Bytes | Last changed | Does |
|---|---|---|---|
| `treatment-explainer-vo.md` | 5,580 | 2026-05-01 | Treatment and script for TreatmentExplainer |
| `stack-explainer-vo.md` | 7,981 | 2026-05-01 | Treatment and script for StackExplainer |
| `claude-ui-workflow-vo.md` | 7,202 | 2026-05-01 | Treatment and script for ClaudeUiWorkflowExplainer |
