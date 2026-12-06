import { ZONE_LABELS } from "@/lib/court";
import type { Zone } from "@/lib/dunkapi";

const pct = (n: number | null) => (n == null ? "not available" : `${(n * 100).toFixed(1)}%`);
const num = (n: number | null) => (n == null ? "not available" : n.toFixed(2));

export function ZoneTable({ zones }: { zones: Zone[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Zone</th>
          <th>Attempts</th>
          <th>Made</th>
          <th>FG%</th>
          <th>Points per shot</th>
          <th>Expected points per shot</th>
        </tr>
      </thead>
      <tbody>
        {zones.map((z) => (
          <tr key={z.zone}>
            <td>{ZONE_LABELS[z.zone] ?? z.zone}</td>
            <td>{z.attempts}</td>
            <td>{z.made}</td>
            <td>{pct(z.pct)}</td>
            <td>{num(z.points_per_shot)}</td>
            <td>{num(z.expected_points_per_shot)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
