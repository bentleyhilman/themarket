# The Market

A live joke stock market. Fixed joke companies, fake news, real chaos.

**Play it: https://bentleyhilman.github.io/themarket/**

Eight tickers — TOAST (Toast Industries), BNNA (Banana3D), EGG (Honest
Farmer Eggs Inc.), MISO (Miso Ramen Corp), GRMN (German Engineering
GmbH), H2O (The Popularity of Water), WMTH (Warmth) and VIBE (The
Vibe). Prices move every few seconds, fake news headlines land every
few minutes and actually move prices, and your own buys and sells
nudge them too. Everyone starts with $1,000 of fake money; the
leaderboard keeps the bragging rights official.

## How it works

This repo is just the static page. All the state — the live market,
accounts, wallets — lives on the benleeservers backend:

    https://benleeservers.taild1044c.ts.net:10000/stocks

The page detects where it's hosted: served from the backend it talks
to itself; served from GitHub Pages it points its API and WebSocket
calls at the backend origin (CORS + a cross-site session cookie make
logins work either way).
