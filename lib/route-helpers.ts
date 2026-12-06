import { NextResponse } from "next/server";
import { MissingKeyError } from "./dunkapi";

export function fail(err: unknown) {
  if (err instanceof MissingKeyError) {
    return NextResponse.json(
      { error: "setup", message: "Set DUNKAPI_API_KEY. Get a free key at https://dunkapi.com/signup" },
      { status: 503 },
    );
  }
  return NextResponse.json({ error: "upstream", message: "Could not load data. Try again." }, { status: 502 });
}
