import { NextResponse } from "next/server";
import { getShotChart } from "@/lib/dunkapi";
import { fail } from "@/lib/route-helpers";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const playerId = p.get("player_id") ?? "";
  const season = Number(p.get("season"));
  if (!/^\d{1,10}$/.test(playerId) || !Number.isInteger(season) || season < 2004 || season > 2100) {
    return NextResponse.json({ error: "bad_request", message: "player_id and season are required" }, { status: 400 });
  }
  try {
    return NextResponse.json(await getShotChart(playerId, season));
  } catch (e) {
    return fail(e);
  }
}
