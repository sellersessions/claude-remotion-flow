# Routing and index, read first

Written 24 Nov 2026 by the Jake folder system. Pointers only, no instructions. Four workspaces produce work (`src/`, `scripts/`, `tools/`, `treatments/`); everything else is reference or local media. Index regenerated 2026-11-24. Sizes are bytes; FLAG marks a file over 12,000, so open the named section, not the whole file. File counts exclude `.DS_Store`.

## Which workspace for which work

| Work | Go to | Then read |
|---|---|---|
| Write or change a video's treatment and voiceover script | `treatments/` | `treatments/ROUTING-AND-INDEX.md` |
| Build, fix or render a composition | `src/` | `src/ROUTING-AND-INDEX.md` |
| Generate voiceover, detect beats, manage the SFX library or the auditioner | `scripts/` | `scripts/ROUTING-AND-INDEX.md` |
| Change the Loop Cutter | `tools/` | `tools/ROUTING-AND-INDEX.md` |
| How a video gets made here (doctrine, spine values, composition status) | `docs/` | `docs/SOURCE-OF-TRUTH.md`, the TL;DR spine section and the "Composition status" section (FLAG) |
| Pick up where the last session stopped | root | `MASTER-LOG.md`, the Kickoff and Next Up sections and the newest Session Log entry only (FLAG) |
| Refresh the README | root | `README.md`, with danny-readme-builder (FLAG) |

Every row: `CLAUDE.md` holds the operating rules (1920x1080 at 30 fps, treatment first, voiceover dry run before spending credits, scrub before render).

## Two projects share this folder

The project registry has two entries that point here. Use this table to tell them apart.

| Registry entry | Parts of this folder that belong to it |
|---|---|
| `claude-remotion-flow` (Remotion Flow) | Everything not listed in the row below: the pipeline, the shared kit in `src/explainer-shared/`, the example and workshop compositions, the Loom walkthroughs, `scripts/`, `tools/`, `treatments/`, `docs/` |
| `ssl-2026` (SSL 2026 event, Saturday 9 May 2026, now past) | `STAGE-CMD.md`; `src/Ssl2026Timelapse.tsx`, `src/PipelineProofDemo16.tsx`, `src/RetechShowcase45.tsx`, `src/ClaudeUiWorkflowExplainer.tsx` (the conference giveaway); `scripts/voice/presets/ssl-2026-house-voice.json`, `scripts/voice/ssl-tune-in.config.json`, `scripts/voice/ssl-tune-in-speed.config.json`; `scripts/music/pull-tiktok-music.py`, `scripts/music/_tiktok-urls-2026-05-11.txt`; `assets/algorithmic-art-kit/` (talk slide templates); `public/assets/ssl-2026-timelapse/`, `public/assets/pipeline-proof/`, `public/assets/retech-showcase/`; `_captures/ssl2026-v3/`. Event planning itself lives in `../event-ops/` and `../SSL-2026-Format/`, not here |

## Folders

| Folder | Kind | Files | Bytes | Open when |
|---|---|---|---|---|
| `src/` | Workspace | 36 | 351,269 | building, fixing or registering a composition |
| `scripts/` | Workspace | 52 | 2,628,503 | voiceover, beat-sync, SFX library, auditioner |
| `tools/` | Workspace | 7 | 369,197 | the Loop Cutter |
| `treatments/` | Workspace | 3 | 20,763 | writing a treatment or voiceover script |
| `docs/` | Reference | 5 | 71,783 | doctrine and history; see "Root and docs files" below |
| `assets/` | Reference | 34 | 431,457 | README logos, system graph, posters, the algorithmic art kit |
| `_videos/` | Reference | 14 | 140,098 | Loom share URLs, the Loom 1 cut sheet, Loom transcripts |
| `_transcripts/` | Reference | 3 | 40,101 | the UmbrellaTutorial preview transcript |
| `public/` | Local media | 769 | 2,470,378,078 | an asset a composition loads; mostly ignored by git, never read whole |
| `out/` | Local only | 53 | 729,417,588 | rendered MP4s; ignored by git |
| `_loom-cuts/` | Local only | 53 | 1,377,753,049 | Loom cut binaries and BandLab mastering hand-off; ignored by git |
| `_captures/` | Local only | 262 | 96,359,356 | verification stills and render checks; ignored by git |
| `.netlify/` | Local only | 1 | 347 | never; local Netlify link for the art kit gallery |
| `_archive/` | Local only | see folder | see folder | retired copies, ignored by git; never pushed |
| node_modules | Not present | 0 | 0 | not installed on this Mac at 24 Nov 2026; `npm install` recreates it, run only when Danny asks |

## Root and docs files

| File | Bytes | Last changed | Open when |
|---|---|---|---|
| `CLAUDE.md` | 1,694 | 2026-11-24 | first, every session: operating rules |
| `MASTER-LOG.md` | 150,870 FLAG | 2026-11-24 | Kickoff, Next Up and newest entry only. Not tracked by git (internal) |
| `README.md` | 49,357 FLAG | 2026-11-24 | the public front page; refresh with danny-readme-builder |
| `HOW-TO-SHIP-AN-EXPLAINER.md` | 9,455 | 2026-05-02 | the six-step recipe. Marked as replaced by `docs/SOURCE-OF-TRUTH.md`, still linked from the README |
| `README.personal.md` | 19,991 FLAG | 2026-04-23 (file date) | rarely. An older personal copy of the README (title "Remotion Studio"); not tracked by git |
| `STAGE-CMD.md` | 924 | 2026-05-09 | historical. Stage cue card for SSL 2026 on 9 May 2026 |
| `docs/SOURCE-OF-TRUTH.md` | 37,663 FLAG | 2026-04-29 | current doctrine; open by section |
| `docs/CONVENTIONS.md` | 5,698 | 2026-04-25 | superseded by `docs/SOURCE-OF-TRUTH.md`; naming history only |
| `docs/README-DESIGN-SYSTEM.md` | 6,481 | 2026-05-04 | SUPERSEDED. The live README design system is `../readme-builder/docs/DESIGN-SYSTEM.md` |
| `docs/CONSOLIDATION-PLAN.md` | 12,835 FLAG | 2026-04-26 | the 18 to 4 workshop video plan, historical |
| `docs/CH05-TEMPLATE-HARDENING.md` | 9,106 | 2026-04-26 | friction catalogue and gates for the chapter pipeline, historical |
| `package.json` | 2,331 | 2026-05-02 | `npm run` names; never edit during a tidy |
| `package-lock.json` | 250,429 | 2026-04-23 | never by hand |
| `remotion.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc` | under 600 each | 2024 to 2026 | build configuration |
| `.env.example` | 351 | 2026-05-02 | the shape of `.env`. Never open `.env` itself |
| `.gitignore` | 2,110 | 2026-11-24 | before adding a new output or media folder |

## Naming rules

- Composition: PascalCase .tsx in `src/`, registered in `src/Root.tsx`, for example `src/StackExplainer.tsx`.
- Treatment: `treatments/<slug>-vo.md`, slug in kebab-case, for example `treatments/stack-explainer-vo.md`.
- Voiceover config: `scripts/voice/<slug>.config.json`, same slug as the treatment.
- Render: `out/<slug>.mp4` through an `npm run render:<slug>` script.
- Captures `_captures/<feature>/`, archived files `_archive/<group>-YYYY-MM-DD/`. Both ignored by git. Never at the root.
