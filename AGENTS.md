# Notes for coding agents

This is a Next.js App Router app (TypeScript) that draws a basketball shot chart from DunkAPI.

## Key rules
- The API key is `DUNKAPI_API_KEY`. Read it only in server code (`lib/dunkapi.ts`, route handlers, server components).
- Never put it in a `"use client"` file, a `NEXT_PUBLIC_` variable, the repo, logs or chat. Keep it in `.env.local` (git-ignored) or the host's environment settings.
- The browser calls only `/api/players` and `/api/shots`. These routes call DunkAPI with fixed tool names and validated params. Never forward a tool name or raw body from the browser.
- Responses are cached for 10 minutes (`next: { revalidate: 600 }`). Keep a cache on any new route; `get_shot_chart` costs 10 credits.

## API
- REST: `POST https://mcp.dunkapi.com/v1/<tool>` with header `x-api-key` and a JSON body. Responses are `{ "data": ... }`.
- Full reference: https://dunkapi.com/llms-full.txt
- Court coordinates are feet: x 0-50 across the court, y measured from the basket at (25, 0).
- Seasons are named by the year they end (2025 = 2024-25). `expected_points_per_shot` is NBA and WNBA only; show "not available" when it is null, never invent a value.

## Extending
- Add a new tool by adding a fixed-name wrapper in `lib/dunkapi.ts` and a thin route under `app/api/`.
- MCP option: https://mcp.dunkapi.com (same key) if you want an agent to call the tools directly.
- Copy: describe the data as "basketball". No league logos or league names in the app name. No betting content.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
