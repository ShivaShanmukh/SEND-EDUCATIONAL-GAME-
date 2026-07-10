import type { ReactElement } from "react";

// One quadrant per interaction — each completed task restores one wedge.
const WEDGES = [
  "M100 100 L100 24 A76 76 0 0 1 176 100 Z",
  "M100 100 L176 100 A76 76 0 0 1 100 176 Z",
  "M100 100 L100 176 A76 76 0 0 1 24 100 Z",
  "M100 100 L24 100 A76 76 0 0 1 100 24 Z",
];

interface Props {
  restoredCount: number;
  total: number;
}

/**
 * The faded/restored zone medallion on the map. Wedges start Fog Grey and
 * crossfade to the zone's subject colour (via CSS) as pieces are restored.
 */
export function ZoneBadge({ restoredCount, total }: Props): ReactElement {
  return (
    <svg viewBox="0 0 200 200" className="zone-badge" aria-hidden="true">
      {WEDGES.slice(0, Math.max(total, 1)).map((d, i) => (
        <path
          key={d}
          d={d}
          className={`wedge${i < restoredCount ? " restored" : ""}`}
        />
      ))}
    </svg>
  );
}
