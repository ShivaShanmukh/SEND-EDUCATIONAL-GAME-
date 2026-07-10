import type { ReactElement } from "react";
import type { ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";
import { UKMap } from "./map/UKMap";

interface Props {
  zones: readonly ZoneContent[];
  progress: Readonly<Record<string, readonly string[]>>;
  onSelectZone: (zoneId: string) => void;
}

/** The living map of the UK, with every zone as a big, calm button below. */
export function MapView({ zones, progress, onSelectZone }: Props): ReactElement {
  return (
    <section className="map-view">
      <header className="map-header">
        <h1>{UI_TEXT.appTitle}</h1>
        <p className="map-intro">{UI_TEXT.appIntro}</p>
      </header>
      <UKMap zones={zones} progress={progress} />
      <p className="map-attribution">{UI_TEXT.mapAttribution}</p>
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
