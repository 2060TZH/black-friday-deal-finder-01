# DealCheck — Real Black Friday Deals, Checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/2060TZH/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/2060TZH/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder for make.fun `black-friday-deal-finder-01`, built from scratch. **86 deals, each found and checked on Nov 27, 2026** in named deals roundups (9to5Mac, CNN Underscored, ComicBook.com, Mashable, Yahoo Shopping, DealNews, Niche Tech Work, BuzzFeed Shopping, a Kohl's guide, Clark Deals, Tasting Table, Slickdeals, 9to5Toys, Bob Vila, Popular Science, ToolGuyd, and Sephora guides) across 10 stores — every card shows the product, store, sale price, usual price, discount, a store link, when the price was checked, and the source it was read in.

What makes it a finder, not a list:

- **An honest verdict on every deal** — NEW LOW, STRONG DEAL, ROUTINE, or INFLATED LIST — with the evidence. Six deals here are routine and one has an inflated list price (the Samsung 990 PRO averaged ~$213, not $639.99); they stay on the page so shoppers can see the difference.
- **Same product, two prices** — 10 products are tracked at two or more stores, with the cheaper store marked, and the home page leads with the five biggest cross-store gaps.
- **Working search and filters** — by text, category, store, minimum discount, maximum price, and verdict; sort by % off, dollars saved, price, or verdict.
- **Phone layout** — single-column cards, sticky search, readable at 390px.

## Run it

Serve `app/` with any static server (e.g. `node serve.ts`, then open http://localhost:8080). No build step, no network at runtime — the deals live in `app/data.js` and `app/data-extra.js`.

## Hand in

`main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts`. Test it with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
