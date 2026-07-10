import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
import { ZoneView } from "../src/components/ZoneView";
import { ZONES } from "../src/content/zones";
import { createSession } from "../src/engine/adaptive";

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/'/g, "&#x27;");
}

describe("App", () => {
  it("renders the faded map with every zone", () => {
    const html = renderToString(<App />);
    expect(html).toContain("Fading Map");
    for (const zone of ZONES) {
      expect(html).toContain(escapeHtml(zone.title));
    }
  });
});

describe.each(ZONES.map((z) => [z.id, z] as const))(
  "ZoneView %s",
  (_id, zone) => {
    it("opens on the first teaching chunk with a start button", () => {
      const html = renderToString(
        <ZoneView
          zone={zone}
          session={createSession()}
          completedIds={[]}
          onInteractionComplete={() => undefined}
          onBackToMap={() => undefined}
        />,
      );
      expect(html).toContain(escapeHtml(zone.interactions[0].title));
      expect(html).toContain("Start");
    });

    it("shows the completion message once every piece is restored", () => {
      const html = renderToString(
        <ZoneView
          zone={zone}
          session={createSession()}
          completedIds={zone.interactions.map((i) => i.id)}
          onInteractionComplete={() => undefined}
          onBackToMap={() => undefined}
        />,
      );
      expect(html).toContain("fully restored");
    });
  },
);
