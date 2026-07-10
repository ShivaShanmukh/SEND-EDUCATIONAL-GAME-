import type { ReactElement } from "react";
import type { ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";
import { ZoneBadge } from "./ZoneBadge";

interface Props {
  zones: readonly ZoneContent[];
  progress: Readonly<Record<string, readonly string[]>>;
  onSelectZone: (zoneId: string) => void;
}

/** The faded world map: every zone is a big, calm button. */
export function MapView({ zones, progress, onSelectZone }: Props): ReactElement {
  return (
    <section className="map-view">
      <header className="map-header">
        <h1>{UI_TEXT.appTitle}</h1>
        <p className="map-intro">{UI_TEXT.appIntro}</p>
      </header>
      <h2 className="visually-hidden">{UI_TEXT.chooseZone}</h2>
      <div className="zone-grid">
        {zones.map((zone) => {
          const done = (progress[zone.id] ?? []).length;
          const total = zone.interactions.length;
          const status =
            done === 0
              ? UI_TEXT.notStarted
              : done === total
                ? UI_TEXT.fullyRestored
                : UI_TEXT.piecesRestored(done, total);
          return (
            <button
              key={zone.id}
              type="button"
              className={`zone-card subject-${zone.subject}`}
              onClick={() => onSelectZone(zone.id)}
            >
              <ZoneBadge restoredCount={done} total={total} />
              <span className="zone-card-title">{zone.title}</span>
              <span className="zone-card-tagline">{zone.tagline}</span>
              <span className="zone-card-status">{status}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
