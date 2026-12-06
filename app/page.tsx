export const dynamic = "force-dynamic";

import { Explorer } from "@/components/explorer";

export default function Page() {
  const hasKey = Boolean(process.env.DUNKAPI_API_KEY);
  return (
    <main>
      <h1>Court Shot Chart Explorer</h1>
      <p className="muted">Basketball shot locations by player and season, with a zone summary.</p>
      {!hasKey && (
        <p className="notice">
          Setup needed: set <code>DUNKAPI_API_KEY</code> in <code>.env.local</code> (server only). Free key:{" "}
          <a href="https://dunkapi.com/signup?utm_source=github&utm_medium=starter&utm_campaign=nba-shot-chart-starter">dunkapi.com/signup</a>
        </p>
      )}
      <Explorer />
      <footer className="muted">Data from <a href="https://dunkapi.com?utm_source=github&utm_medium=starter&utm_campaign=nba-shot-chart-starter">DunkAPI</a>.</footer>
    </main>
  );
}
