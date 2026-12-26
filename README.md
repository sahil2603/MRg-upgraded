# MrG: Seven Shows (concept demo)

Concept site by Sahil Builds. Not MrG's official site.

- The `.html` files, `_astro/`, `art/` and `fonts/` in the root are the finished site that GitHub Pages serves.
- `source/` is the Astro project. Shows, links, leaderboard and sample content live in `source/src/data.ts`; the animated studio and effects are in `source/src/lib.ts`.

To change it: `cd source && npm install && npm run build`, delete the old `_astro/` in the root, then copy everything in `source/dist/` over the root.
