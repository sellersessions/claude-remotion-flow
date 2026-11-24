# CLAUDE.md - Claude Remotion Flow

## Routing, read first

Open `ROUTING-AND-INDEX.md` in this folder before anything else. It says which of the four workspaces (`src/`, `scripts/`, `tools/`, `treatments/`) holds the work, which files each task reads, and which to leave closed; each workspace has its own `ROUTING-AND-INDEX.md`. It also says which parts of this folder belong to the SSL 2026 event rather than the Remotion pipeline.
Written 24 Nov 2026 by the Jake folder system. It points at files and adds no instructions. The rules below are copied from `HOW-TO-SHIP-AN-EXPLAINER.md` and the kickoff of `MASTER-LOG.md`, not new.

## Operating rules

- **Doctrine lives in `docs/SOURCE-OF-TRUTH.md`.** It says it replaces `docs/CONVENTIONS.md` and `HOW-TO-SHIP-AN-EXPLAINER.md`, which stay in place until it is signed off.
- **Every video is 1920x1080 at 30 fps.**
- **The treatment comes first.** Write `treatments/<slug>-vo.md` before any composition code. If the treatment is wrong, the render is wrong.
- **Estimate voiceover before generating it.** Run `scripts/voice/generate-vo.ts` with `--dry-run` first; generation spends ElevenLabs credits. House voice preset: stability 0.31, similarity 1.0, speed 0.9.
- **Music beds:** never reuse a bed across videos in the same series. The house default is the `HOUSE_DEFAULT` bed at a flat volume, with no ducking.
- **Scrub in Studio before rendering.** `npm run dev`, scrub, take timecode feedback, and render the MP4 only when it is signed off.
- **Voiceover script text uses the long dash as a pacing mark** for ElevenLabs, in place of hard stops.
- **Never open `.env`.** It holds the voiceover API key; `.env.example` shows its shape.
