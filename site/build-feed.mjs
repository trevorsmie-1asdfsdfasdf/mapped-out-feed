// Copies the feed into the web app as live-feed.js. Drops overnight readings that show every lift closed
// (Whistler, Niseko read 0 open lifts at night), unless the resort's season is over.
import { readFileSync, writeFileSync } from 'node:fs';
const [src, dst] = process.argv.slice(2);
const f = JSON.parse(readFileSync(src, 'utf8'));
for (const [id, L] of Object.entries(f.live || {})) if (L && L.liftsOpen === 0 && !L.seasonClosed) delete f.live[id];
writeFileSync(dst, 'window.LIVE_FEED = ' + JSON.stringify(f) + ';\n');
