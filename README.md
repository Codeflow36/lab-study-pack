# Lab coordinator study pack

A 40-day visual study pack that installs on a phone and works offline.

| Folder | What it holds |
| --- | --- |
| `index.html` | All the text |
| `css/` | Colours and layout |
| `js/app.js` | Pictures, tabs, menu, ticks, search |
| `js/pwa.js` | Install hint, offline support, update bar |
| `tools/` | Script that rebuilds `sw.js` |

**After changing any file**, run `python3 tools/build.py` before you commit. This gives the app a new version number, so installed phones offer the update.

Examples in the pack are made up. The site's own procedures always come first.

Font: Overpass, SIL Open Font License (`fonts/LICENSE.txt`).
