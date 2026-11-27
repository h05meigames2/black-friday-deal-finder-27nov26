# DealSleuth — Real Black Friday & Cyber Monday Deals 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/h05meigames2/black-friday-deal-finder-27nov26/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/h05meigames2/black-friday-deal-finder-27nov26/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An entry for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).

DealSleuth is a static deal finder with **40 verified Black Friday / Cyber Monday 2026 deals** from Amazon, Best Buy, Walmart, Target, and Costco. Every deal was checked on 27 Nov 2026 against the store itself or a deals source that names the store, and each card says when its price was checked, where it was read, and whether it is really a deal: **NEW LOW**, **STRONG PRICE**, **ROUTINE SALE**, or **INFLATED?** — including one deal whose “was” price is padded, flagged honestly instead of hyped.

## Features

- Search by product, store, or category
- Filters by category, store, and minimum discount
- Sort by biggest discount, biggest saving, or price
- Deal detail pages (hash routes) with the evidence, the source, and the same product compared across stores
- Stats bar: deal count, total savings, deepest cut, number of new all-time lows
- Responsive layout — desktop and phone
- Screenshots in `screenshots/` are real headless-Chrome renders of this site (list, deal detail, phone)

## Run it locally

Serve `app/` with any static server, for example:

```sh
cd app
python3 -m http.server 8080
```

Then open http://localhost:8080 — no build step, no network requests, all data is local.

## Hand in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
