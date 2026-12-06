// Server-only helper. Import it from route handlers or server components, never from a "use client" file.
const BASE = "https://mcp.dunkapi.com/v1";

export class MissingKeyError extends Error {}

export type Player = {
  player_id: string;
  name: string;
  position: string | null;
  team: string | null;
  last_season: number | null;
};

export type Zone = {
  zone: string;
  attempts: number;
  made: number;
  pct: number | null;
  points_per_shot: number | null;
  expected_points_per_shot: number | null;
};

export type Shot = { x: number; y: number; made: boolean; pts: number };

export type ShotChart = {
  season: number;
  zones: Zone[];
  field_goal_attempts: number;
  shots?: Shot[];
};

// Fixed tool names only. The browser can never choose which tool is called.
async function call<T>(tool: "search_players" | "get_shot_chart", body: Record<string, unknown>): Promise<T> {
  const key = process.env.DUNKAPI_API_KEY;
  if (!key) throw new MissingKeyError("DUNKAPI_API_KEY is not set");
  const res = await fetch(`${BASE}/${tool}`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key },
    body: JSON.stringify(body),
    next: { revalidate: 600 }, // cache for 10 minutes
  });
  if (!res.ok) throw new Error(`DunkAPI ${tool} returned ${res.status}`);
  const json = (await res.json()) as { data: T };
  return json.data;
}

export async function searchPlayers(name: string): Promise<Player[]> {
  const data = await call<{ players: Player[] }>("search_players", { name, league: "nba", limit: 8 });
  return data.players;
}

export function getShotChart(playerId: string, season: number): Promise<ShotChart> {
  return call<ShotChart>("get_shot_chart", {
    player_id: playerId,
    season,
    include_shots: true,
    league: "nba",
  });
}
