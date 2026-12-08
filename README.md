# Mapped Out live feed (free)

One job collects forecasts and live lift/run status for all 25 resorts and publishes `live-feed.json` and `live-feed.js`.

| Resorts | Forecast | Lifts | Runs | Base depth | Source |
|---|---|---|---|---|---|
| 15 in the Alps | yes | yes | yes | yes | LiftRadar (CC BY 4.0), from each resort |
| Whistler, Vail, Park City, Big Sky, Mammoth, Niseko | yes | yes | no | no (keeps the baked value) | Liftie parsers (BSD-3), from each resort's site |
| Hakuba, Nozawa, Shiga Kogen, Rusutsu | yes | no | no | no | none yet |
| all 25 | MET Norway Locationforecast (CC BY 4.0) | | | | |

Credits the app must show: "Data from MET Norway", "LiftRadar (liftradar.eu)", and the resort.
LiftRadar asks paid apps to email them first (miron at liftradar.eu).

## Run it
- Locally: `npm install && node collect.mjs out` (Node 20+).
- Free hosting: this folder is the public repo trevorsmie-1asdfsdfasdf/mapped-out-feed. `.github/workflows/feed.yml` runs every 30 minutes and force-pushes the output to the `feed-data` branch, served at `https://raw.githubusercontent.com/trevorsmie-1asdfsdfasdf/mapped-out-feed/feed-data/live-feed.json`.
- iPhone app: set `LiftStatusService.feedURL` in `ios/MappedOut/Services/Services.swift` to that address.
- Web preview: copy `out/live-feed.js` over the artifact's `live-feed.js` (the page can't fetch, so it only updates when republished).

## How matching works
- Status counts only on the day it was reported, in the resort's time zone.
- Runs close by number (`closed`), or by name where the app's map has no numbers (`closedRuns`). Lifts close by name (`closedLifts`), using the app's own names.
- Names are compared without accents, lift-type words (TSD, Bahn, Express...), French/Italian articles and codes like "P1 •".
- If several feed items share a name, the app's item is closed only when all of them are closed. Anything that doesn't line up stays open, as before.
- `resorts.json` is built from the app's resort data (ids, lift names, run numbers/names, time zone, mid-mountain height). Rebuild it when resorts change.

## Fragile parts
- Liftie and LiftRadar read resort websites. A redesign breaks that resort until the parser is fixed upstream.
- MET Norway: send a real User-Agent, at most 20 requests a second, cache. 25 calls every 30 minutes is far below that.
