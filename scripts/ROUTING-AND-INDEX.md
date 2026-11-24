# scripts/ routing and index

Written 24 Nov 2026. Pointers only. 52 files plus this one, in four subfolders and one loose script. Sizes are bytes; FLAG marks a file over 12,000.

| Task | Read | Skip | Use |
|---|---|---|---|
| Generate voiceover for a composition | the composition's `voice/<slug>.config.json`, `voice/presets/ssl-2026-house-voice.json` | `voice/generate-vo.py` (older Python generator), `voice/tuning-ui.py`, `voice/reference/` | `node --strip-types voice/generate-vo.ts <config.json> --dry-run`, then without `--dry-run`; then `voice/post-process.py` |
| Clean or stitch generated voiceover | `voice/synth-chapter.py` or `voice/stitch-lines.py` header comments | the config files | `voice/post-process.py`, `voice/auto-trim-and-concat.py` |
| Beat-sync a composition to a music bed | `../HOW-TO-SHIP-AN-EXPLAINER.md` step 3 | `music/output/` (generated) | `music/detect-onsets.py`, then `music/auto-snap.ts` |
| Pull music from TikTok for an event audition | `music/_tiktok-urls-2026-05-11.txt` | everything else | `music/pull-tiktok-music.py` |
| Audition, shortlist or repair the SFX library | nothing first | `sfx/auditioner/index.html` (FLAG) unless changing the auditioner UI | `npm run audition`, `npm run library:doctor`, `npm run library:fetch` |
| Wire shortlisted SFX into code | nothing | everything else | `node --strip-types sfx/shortlist-to-code.ts` (rewrites `../src/explainer-shared/sfx-library.ts`) |
| Grow the SFX catalogue | `sfx/pixabay-scrape.mjs` header | `sfx/auditioner/` | `sfx/pixabay-scrape.mjs`, then `sfx/merge-inbox-to-library.mjs` |
| Change the Loop Cutter | nothing here | everything | hand to `../tools/` |

Every row: voiceover generation spends ElevenLabs credits, so the dry run comes first (`../CLAUDE.md`). Never open `../.env`.

| File or folder | Bytes | Last changed | Does |
|---|---|---|---|
| `master-leo-voice.sh` | 1,429 | 2026-05-01 | Light voice mastering for the ClaudeCodeToolsWindows source clips |
| `voice/generate-vo.ts` | 14,504 FLAG | 2026-05-01 | ElevenLabs generator, per scene or one chapter stem, with `--dry-run` |
| `voice/post-process.py` | 18,787 FLAG | 2026-05-02 | Cleans and splits the chapter stem, writes timings |
| `voice/tuning-ui.py` | 13,224 FLAG | 2026-04-22 | Local voice tuning page, early sessions |
| `voice/generate-vo.py` | 4,380 | 2026-04-22 | Older Python generator |
| `voice/synth-chapter.py`, `voice/stitch-lines.py`, `voice/auto-trim-and-concat.py`, `voice/process-stinger.py` | 3,289, 5,768, 6,279, 2,514 | 2026-04-22 to 2026-05-02 | Voiceover assembly helpers |
| `voice/*.config.json` (13 files) and `voice/config.example.json` | 773 to 2,616 each | 2026-04-22 to 2026-05-03 | One voiceover config per composition, plus the example |
| `voice/presets/ssl-2026-house-voice.json` | 1,387 | 2026-04-22 | House voice settings |
| `voice/prepare-reference.sh`, `voice/regen-tagged.sh`, `voice/snapshot-pass.sh`, `voice/requirements.txt` | 698, 1,127, 1,245, 46 | 2026-04-22 to 2026-05-02 | Shell helpers and Python requirements |
| `voice/reference/` | 3 files, 2,400,157 | 2026-04-16 to 2026-04-22 | Voice clone reference audio; the two WAVs are ignored by git and stay local |
| `music/detect-onsets.py`, `music/auto-snap.ts` | 3,850, 6,077 | 2026-04-23 | Onset detection and snap helper |
| `music/pull-tiktok-music.py`, `music/_tiktok-urls-2026-05-11.txt` | 7,883, 757 | 2026-05-11 | TikTok music pull for the SSL 2026 audition |
| `music/output/` | 5 files, 5,976 | 2026-04-23 | Generated onset JSON |
| `sfx/auditioner/` | 3 files, 58,447 | 2026-05-02 | Auditioner server, page (`sfx/auditioner/index.html` 37,658 FLAG, `sfx/auditioner/server.mjs` 12,632 FLAG) and redesign moodboard |
| `sfx/*.mjs`, `sfx/shortlist-to-code.ts` | 8 files, 46,681 | 2026-04-22 to 2026-05-02 | Library scripts behind the `npm run library:*` commands |
| `tutorial-scripts/module-1-claude-md.md` | 1,687 | 2026-04-29 | Tutorial voiceover script |
