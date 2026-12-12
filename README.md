# BasilForge

The site at https://basilforge.github.io, سَمَر (Samar): Windows tools for players, in English and Arabic, and Arabic game translations, in Arabic only. The home page has two doors: Tools (`/tools/`, `/ar/tools/`) and Translations (`/ar/translations/`). Built with Astro and published to GitHub Pages on every push to `main` and once a day.

Add a tool: `src/projects/<slug>.ts` (like `kairos.ts`, with `addedAt`), a line in `src/projects/index.ts`, and its pictures in `public/media/<slug>/`. The tools wing shows Kairos's GitHub release numbers for every tool today (`src/components/ToolsPage.astro`): a second tool with a download needs its own repository, passed through `src/lib/github.ts`, first.

Add a translation: `src/translations/<slug>.ts` (like `mgs1.ts`), a line in `src/translations/index.ts`, its pictures in `public/media/<slug>/` from a script like `tools/mgs1-media.py` (start-of-game and menu shots only: no spoilers), and the patch itself in `public/downloads/` named with its version (`<Name>-v<version>.zip`, set in the entry's `download`; only the patch, never game files). The page reads the size from the file; delete the old zip when a new version replaces it. Search and filters appear on a wing from 9 items.
