# NBA Shot Chart Starter

Search a basketball player, pick a season, and see an SVG half-court shot chart (made and missed shots) with a zone table: attempts, makes, FG%, points per shot and expected points per shot.

![Shot chart screenshot](docs/screenshot.png)

Built with Next.js (App Router), TypeScript and no UI dependencies. Data comes from [DunkAPI](https://dunkapi.com?utm_source=github&utm_medium=starter&utm_campaign=nba-shot-chart-starter).

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsports-data-hq%2Fnba-shot-chart-starter&env=DUNKAPI_API_KEY&envDescription=Free%20DunkAPI%20key%20(500%20credits%20a%20month%2C%20no%20card)&envLink=https%3A%2F%2Fdunkapi.com%2Fsignup%3Futm_source%3Dgithub%26utm_medium%3Dstarter%26utm_campaign%3Dnba-shot-chart-starter)

Get a free key: <https://dunkapi.com/signup?utm_source=github&utm_medium=starter&utm_campaign=nba-shot-chart-starter> (500 credits a month, no card).

## Run locally

```bash
npm install
cp .env.example .env.local   # then add your key after DUNKAPI_API_KEY=
npm run dev
```

Open http://localhost:3000.

## How the key stays private

`DUNKAPI_API_KEY` is read only in server code (`lib/dunkapi.ts`). The browser calls two routes of this app, `/api/players?name=` and `/api/shots?player_id=&season=`. They call DunkAPI with fixed tool names and validated params, and cache each response for 10 minutes. The key is never sent to the client.

## Credit costs

| Call | Route | Credits |
|---|---|---|
| `search_players` | `/api/players` | 1 |
| `get_shot_chart` (with shots) | `/api/shots` | 10 |

A cached repeat within 10 minutes costs nothing. One player and season is about 11 credits.

## Extending with a coding agent

See [AGENTS.md](AGENTS.md) for the rules (keep the key server-side, fixed routes only). Full API reference: <https://dunkapi.com/llms-full.txt>.

## Licence

MIT. See [LICENSE](LICENSE).
