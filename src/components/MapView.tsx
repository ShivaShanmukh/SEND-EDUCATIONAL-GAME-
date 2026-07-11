import type { ReactElement } from "react";
import type { ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";
import { EXPEDITION_UNLOCK_COUNT } from "../engine/expedition";
import { UKMap } from "./map/UKMap";
import { SubjectPanel } from "./SubjectPanel";

interface Props {
  zones: readonly ZoneContent[];
  progress: Readonly<Record<string, readonly string[]>>;
  /** Fully restored zones in journey order — the expedition's stops. */
  stops: readonly ZoneContent[];
  expeditionDone: number;
  onStartExpedition: () => void;
  onSelectZone: (zoneId: string) => void;
  onReset: () => void;
}

/**
 * The living map of the UK — the primary experience — with every zone as a
 * big, calm button below and a slim shortcut panel on the right edge for
 * jumping straight to a subject's lesson.
 */
export function MapView({
  zones,
  progress,
  stops,
  expeditionDone,
  onStartExpedition,
  onSelectZone,
  onReset,
}: Props): ReactElement {
  const unlocked = stops.length >= EXPEDITION_UNLOCK_COUNT;
  const expeditionStatus =
    expeditionDone === 0
      ? UI_TEXT.expeditionNewStatus
      : expeditionDone >= stops.length
        ? UI_TEXT.expeditionTrailComplete
        : UI_TEXT.expeditionStopsProgress(expeditionDone, stops.length);
  return (
    <section className="map-view">
      <header className="map-header">
        <h1>{UI_TEXT.appTitle}</h1>
        <p className="map-intro">{UI_TEXT.appIntro}</p>
      </header>
      <div className="map-layout">
        <div className="map-main">
          <UKMap
            zones={zones}
            progress={progress}
            trail={
              unlocked
                ? { zoneIds: stops.map((s) => s.id), legsDone: expeditionDone }
                : undefined
            }
          />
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
          <div className="expedition-area">
            {unlocked ? (
              <button
                type="button"
                className="zone-card expedition-card"
                onClick={onStartExpedition}
              >
                <span className="zone-card-title">{UI_TEXT.expeditionTitle}</span>
                <span className="zone-card-tagline">{UI_TEXT.expeditionTagline}</span>
                <span className="zone-card-status">{expeditionStatus}</span>
              </button>
            ) : (
              <p className="expedition-locked">{UI_TEXT.expeditionLocked}</p>
            )}
          </div>
        </div>
        <SubjectPanel
          zones={zones}
          progress={progress}
          onSelectZone={onSelectZone}
          onReset={onReset}
        />
      </div>
    </section>
  );
}
