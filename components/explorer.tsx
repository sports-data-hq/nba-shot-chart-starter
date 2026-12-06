"use client";

import { useState } from "react";
import { CourtSvg } from "./court-svg";
import { ZoneTable } from "./zone-table";
import type { Player, ShotChart } from "@/lib/dunkapi";

const SEASONS = [2026, 2025, 2024, 2023, 2022, 2021, 2020];
const label = (s: number) => `${s - 1}-${String(s).slice(2)}`;

export function Explorer() {
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [player, setPlayer] = useState<Player | null>(null);
  const [season, setSeason] = useState(2025);
  const [chart, setChart] = useState<ShotChart | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function request<T>(url: string): Promise<T | null> {
    setError(null);
    const res = await fetch(url);
    const json = await res.json();
    if (!res.ok) {
      setError(json.message ?? "Something went wrong.");
      return null;
    }
    return json as T;
  }

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await request<{ players: Player[] }>(`/api/players?name=${encodeURIComponent(query)}`);
    if (r) setPlayers(r.players);
    setBusy(false);
  }

  async function load(p: Player, s: number) {
    setPlayer(p);
    setBusy(true);
    setChart(null);
    const r = await request<ShotChart>(`/api/shots?player_id=${p.player_id}&season=${s}`);
    if (r) setChart(r);
    setBusy(false);
  }

  return (
    <>
      <form onSubmit={search} className="row">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a player, for example curry" aria-label="Player name" />
        <button type="submit" disabled={busy || query.trim().length < 2}>Search</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {players.length > 0 && (
        <ul className="results">
          {players.map((p) => (
            <li key={p.player_id}>
              <button type="button" onClick={() => load(p, season)} aria-pressed={player?.player_id === p.player_id}>
                {p.name} <span className="muted">{[p.position, p.team].filter(Boolean).join(" / ")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {player && (
        <section>
          <div className="row">
            <h2>{player.name}</h2>
            <select
              value={season}
              aria-label="Season"
              onChange={(e) => {
                const s = Number(e.target.value);
                setSeason(s);
                load(player, s);
              }}
            >
              {SEASONS.map((s) => (
                <option key={s} value={s}>{label(s)}</option>
              ))}
            </select>
          </div>
          {busy && <p className="muted">Loading</p>}
          {chart && (
            <>
              {chart.shots && chart.shots.length > 0 ? (
                <>
                  <CourtSvg shots={chart.shots} />
                  <p className="legend"><span className="dot made" /> made <span className="x">x</span> missed</p>
                </>
              ) : (
                <p className="muted">No located shots for this season.</p>
              )}
              <ZoneTable zones={chart.zones} />
            </>
          )}
        </section>
      )}
    </>
  );
}
