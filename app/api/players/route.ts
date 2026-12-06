import { NextResponse } from "next/server";
import { searchPlayers } from "@/lib/dunkapi";
import { fail } from "@/lib/route-helpers";

export async function GET(req: Request) {
  const name = (new URL(req.url).searchParams.get("name") ?? "").trim().slice(0, 60);
  if (name.length < 2) return NextResponse.json({ players: [] });
  try {
    return NextResponse.json({ players: await searchPlayers(name) });
  } catch (e) {
    return fail(e);
  }
}
