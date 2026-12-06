// Court coordinates are feet. x runs 0-50 across the court; y is measured from the basket, which sits at (25, 0).
export const COURT_W = 50;
export const BASELINE_Y = -5.25; // baseline is 5.25 ft behind the basket
export const HALF_Y = 41.75; // half-court line (47 ft from baseline minus 5.25)

export const ZONE_LABELS: Record<string, string> = {
  restricted_area: "Restricted area",
  paint: "Paint (non-restricted)",
  midrange: "Mid-range",
  corner_3: "Corner 3",
  above_break_3: "Above-the-break 3",
  free_throw: "Free throws",
};
