import { useState } from "react";
import type { ReactElement } from "react";
import { ExpeditionView } from "./components/ExpeditionView";
import { MapView } from "./components/MapView";
import { ZoneView } from "./components/ZoneView";
import { getZone, ZONES } from "./content/zones";
import { createSession, recordResult } from "./engine/adaptive";
import type { InteractionResult, SessionState } from "./engine/adaptive";
import { expeditionStops } from "./engine/expedition";
import { MARKERS } from "./map/zoneGeography";

type View =
  | { kind: "map" }
  | { kind: "zone"; zoneId: string }
  | { kind: "expedition" };

/**
 * All state is in-memory and dies with the page — no storage of any kind.
 * That is a hard product constraint (see CLAUDE.md), not an omission.
 */
export function App(): ReactElement {
  const [view, setView] = useState<View>({ kind: "map" });
  const [session, setSession] = useState<SessionState>(createSession);
  const [progress, setProgress] = useState<Record<string, string[]>>({});
  const [expeditionDone, setExpeditionDone] = useState(0);

  /** Fade the whole map again: fresh session, no progress, back to the start. */
  const handleReset = (): void => {
    setSession(createSession());
    setProgress({});
    setExpeditionDone(0);
    setView({ kind: "map" });
  };

  const handleInteractionComplete = (
    zoneId: string,
    interactionId: string,
    result: InteractionResult,
  ): void => {
    setSession((s) => recordResult(s, result));
    setProgress((p) => ({
      ...p,
      [zoneId]: [...(p[zoneId] ?? []), interactionId],
    }));
  };

  // Journey order is south to north; SVG y grows downward, so y = southness.
  const stops = expeditionStops(ZONES, progress, (id) => MARKERS[id]?.y ?? 0);

  if (view.kind === "expedition") {
    return (
      <main className="app">
        <ExpeditionView
          stops={stops}
          session={session}
          completedStops={expeditionDone}
          onResult={(result) => setSession((s) => recordResult(s, result))}
          onStopComplete={() => setExpeditionDone((n) => n + 1)}
          onBackToMap={() => setView({ kind: "map" })}
        />
      </main>
    );
  }
  const zone = view.kind === "zone" ? getZone(view.zoneId) : undefined;
  if (view.kind === "zone" && zone !== undefined) {
    return (
      <main className="app">
        <ZoneView
          zone={zone}
          session={session}
          completedIds={progress[zone.id] ?? []}
          onInteractionComplete={(interactionId, result) =>
            handleInteractionComplete(zone.id, interactionId, result)
          }
          onBackToMap={() => setView({ kind: "map" })}
        />
      </main>
    );
  }
  return (
    <main className="app app-map">
      <MapView
        zones={ZONES}
        progress={progress}
        stops={stops}
        expeditionDone={expeditionDone}
        onStartExpedition={() => setView({ kind: "expedition" })}
        onSelectZone={(zoneId) => setView({ kind: "zone", zoneId })}
        onReset={handleReset}
      />
    </main>
  );
}
