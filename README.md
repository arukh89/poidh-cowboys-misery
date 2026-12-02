# The Cowboys Misery Index

A data-driven web app quantifying the misery of being a Dallas Cowboys fan since 2000, built for [poidh bounty #1571](https://poidh.xyz/base/bounty/1571).

## What it is

Every Cowboys season from 2000 through 2025 gets a **Misery Index** score (0–100) from a published formula combining:

- **Futility** — losing seasons hurt, up to a point
- **Playoff heartbreak** — losing in the Divisional Round hurts more than missing the playoffs
- **Expectation gap** — how far the season fell short of a transparent expectation model (last season's wins regressed toward 8)
- **Signature pain** — scored events like the 2006 botched hold, the overturned Dez Bryant catch, the 26–3 blown lead, and the 48–32 Wild Card loss
- **Drought pressure** — each year without a title makes the same failure hurt more

The app includes live drought counters (Super Bowl win: January 28, 1996; NFC Championship Game: January 14, 1996), a season-by-season explorer, a false-hope chart, and a fanbase comparison against five other NFL fanbases plus MLB/NHL fanbases scored with the same published yardstick.

## How to run

No build step. Serve the folder with any static host, or open `index.html` directly:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Files: `index.html` (UI + logic), `data.js` (all season and fanbase data), `og.png` (social preview image).

## Data sources

- Season records & playoff outcomes: [Pro-Football-Reference — Dallas Cowboys](https://www.pro-football-reference.com/teams/dal/), [Pro Football Network — record by year](https://www.profootballnetwork.com/nfl-hq/teams/dallas-cowboys/record-by-year)
- Last Super Bowl win / NFC Championship appearance: [1995 Dallas Cowboys season](https://en.wikipedia.org/wiki/1995_Dallas_Cowboys_season), [Pro Football Network](https://www.profootballnetwork.com/last-time-dallas-cowboys-won-super-bowl/)
- Signature moments: [Cowboys–Packers rivalry game log](https://www.dallascowboysloverfan.com/cowboys-vs-packers-quiz.html), [worst Cowboys seasons since 2000](https://en.albat.com/lista/nfl-the-15-worst-seasons-for-the-dallas-cowboys-since-2000-shocking-collapses-injuries-and-missed-opportunities-20260402-0005.html)
- Droughts: [Pro Football Network](https://www.profootballnetwork.com/longest-super-bowl-droughts-in-nfl-2026/), [The Analyst](https://theanalyst.com/articles/longest-postseason-droughts-in-nfl-history), [Championship Drought](https://championshipdrought.com/), [Sports-King](https://www.sports-king.com/longest-championship-droughts-sports-4239/)

Data as of December 3, 2026. Completed seasons 2000–2025; the in-progress 2026 season is excluded. Records, outcomes, and dates are factual and sourced; pain scores and the expectation model are transparent estimates with the rubric published in the app.

## License

MIT — see `LICENSE`. Not affiliated with the Dallas Cowboys or the NFL.
