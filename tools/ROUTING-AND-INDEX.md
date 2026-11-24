# tools/ routing and index

Written 24 Nov 2026. Pointers only. One tool, the Loop Cutter: 7 files plus this one. Sizes are bytes; FLAG marks a file over 12,000.

| Task | Read | Skip | Use |
|---|---|---|---|
| Run the Loop Cutter | nothing | everything | `npm run audition`, then open `localhost:4747/cutter` |
| Change the Loop Cutter's behaviour | `loop-cutter/cutter.js`, the function concerned only (FLAG) | `loop-cutter/_captures/`, `loop-cutter/MOODBOARD-stitch-redesign.md` | none |
| Change the Loop Cutter's look | `loop-cutter/styles.css` (FLAG), `loop-cutter/MOODBOARD-stitch-redesign.md` (FLAG) | `loop-cutter/cutter.js` | none |
| Change how a saved clip reaches the library | nothing here | everything | hand to `../scripts/` (`../scripts/sfx/auditioner/server.mjs`, the save-clip endpoint) |

Every row: the cutter is served by the auditioner server in `../scripts/sfx/auditioner/`; there is no separate start command.

| File | Bytes | Last changed | Does |
|---|---|---|---|
| `loop-cutter/index.html` | 13,500 FLAG | 2026-05-02 | Page markup |
| `loop-cutter/cutter.js` | 64,093 FLAG | 2026-05-02 | Transport, markers, loop, bar grid, save back to library |
| `loop-cutter/styles.css` | 33,454 FLAG | 2026-05-02 | Styling |
| `loop-cutter/MOODBOARD-stitch-redesign.md` | 12,375 FLAG | 2026-05-01 | Redesign brief, sessions 25 and 26 |
| `loop-cutter/_captures/anchor-lock/` | 3 files, 245,775 | 2026-04-29 | Screenshots of the anchor lock states; ignored by git |
