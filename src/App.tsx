import { useState } from "react";
import type { ReactElement } from "react";
import { MapView } from "./components/MapView";
import { ZoneView } from "./components/ZoneView";
import { getZone, ZONES } from "./content/zones";
import { createSession, recordResult } from "./engine/adaptive";
import type { InteractionResult, SessionState } from "./engine/adaptive";

type View = { kind: "map" } | { kind: "zone"; zoneId: string };

/**
 * All state is in-memory and dies with the page — no storage of any kind.
 * That is a hard product constraint (see CLAUDE.md), not an omission.
 */
export function App(): ReactElement {
  const [view, setView] = useState<View>({ kind: "map" });
  const [session, setSession] = useState<SessionState>(createSession);
  const [progress, setProgress] = useState<Record<string, string[]>>({});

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
    <main className="app">
      <MapView
        zones={ZONES}
        progress={progress}
        onSelectZone={(zoneId) => setView({ kind: "zone", zoneId })}
      />
    </main>
  );
}
