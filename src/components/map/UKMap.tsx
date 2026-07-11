import type { ReactElement } from "react";
import type { ZoneContent } from "../../content/types";
import { UK_PATHS, UK_VIEWBOX } from "../../map/ukOutline.generated";
import {
  BLACKOUT_ANCHOR,
  CITY_ANCHOR,
  COAST_ANCHOR,
  HIGHLANDS_ANCHOR,
  INDUSTRY_ANCHOR,
  LABELS,
  MARKERS,
  THAMES_POINTS,
  TUDOR_ANCHOR,
  WALL_END,
  WALL_START,
} from "../../map/zoneGeography";
import { BlackoutStreetArt } from "./BlackoutStreetArt";
import { CitySkylineArt } from "./CitySkylineArt";
import { HeadlandStackArt } from "./HeadlandStackArt";
import { HighlandRiseArt } from "./HighlandRiseArt";
import { IndustryArt } from "./IndustryArt";
import { RiverDrawPath } from "./RiverDrawPath";
import { RomanWallArt } from "./RomanWallArt";
import { TudorVillageArt } from "./TudorVillageArt";

interface Props {
  zones: readonly ZoneContent[];
  progress: Readonly<Record<string, readonly string[]>>;
  /** The expedition's golden route: stop zone ids in journey order. */
  trail?: { zoneIds: readonly string[]; legsDone: number };
}

/**
 * The living map of the UK. The coastline is real (traced from ONS Open
 * Geography data, OGL v3.0); each zone's progress redraws the map at that
 * zone's real location — the reward looks like the content itself.
 */
export function UKMap({ zones, progress, trail }: Props): ReactElement {
  const done = (zoneId: string): number => (progress[zoneId] ?? []).length;
  const total = (zoneId: string): number =>
    zones.find((z) => z.id === zoneId)?.interactions.length ?? 4;
  const trailPoints =
    trail === undefined
      ? []
      : trail.zoneIds
          .map((id) => MARKERS[id])
          .filter((p): p is { x: number; y: number } => p !== undefined);

  return (
    <svg
      viewBox={UK_VIEWBOX}
      className="uk-map"
      role="img"
      aria-label="A map of the United Kingdom. Each place you restore comes to life at its real location."
    >
      {UK_PATHS.map((d) => (
        <path key={d.slice(0, 24)} d={d} className="uk-land" />
      ))}

      <RiverDrawPath
        points={THAMES_POINTS}
        progress={done("river-system")}
        total={total("river-system")}
        strokeWidth={3.5}
      />
      <g transform={`translate(${TUDOR_ANCHOR.x} ${TUDOR_ANCHOR.y}) scale(0.8)`}>
        <TudorVillageArt progress={done("tudor-everyday-life")} />
      </g>
      <g transform={`translate(${HIGHLANDS_ANCHOR.x} ${HIGHLANDS_ANCHOR.y}) scale(0.9)`}>
        <HighlandRiseArt progress={done("mountains-highlands")} />
      </g>
      <g transform={`translate(${WALL_START.x} ${(WALL_START.y + WALL_END.y) / 2})`}>
        <RomanWallArt
          length={WALL_END.x - WALL_START.x}
          progress={done("roman-britain")}
          total={total("roman-britain")}
        />
      </g>
      <g transform={`translate(${COAST_ANCHOR.x} ${COAST_ANCHOR.y}) scale(0.55)`}>
        <HeadlandStackArt progress={done("coasts")} />
      </g>
      <g transform={`translate(${CITY_ANCHOR.x} ${CITY_ANCHOR.y}) scale(0.6)`}>
        <CitySkylineArt progress={done("towns-and-cities")} />
      </g>
      <g transform={`translate(${INDUSTRY_ANCHOR.x} ${INDUSTRY_ANCHOR.y}) scale(0.6)`}>
        <IndustryArt progress={done("industrial-revolution")} />
      </g>
      <g transform={`translate(${BLACKOUT_ANCHOR.x} ${BLACKOUT_ANCHOR.y}) scale(0.6)`}>
        <BlackoutStreetArt progress={done("wwii-home-front")} />
      </g>
      {trail !== undefined && trailPoints.length >= 2 && (
        <RiverDrawPath
          points={trailPoints}
          progress={trail.legsDone}
          total={trailPoints.length - 1}
          strokeWidth={2.5}
          variant="trail-draw"
        />
      )}

      {zones.map((zone) => {
        const marker = MARKERS[zone.id];
        const label = LABELS[zone.id];
        if (marker === undefined || label === undefined) return null;
        return (
          <g key={zone.id} className={`map-zone subject-${zone.subject}`}>
            {done(zone.id) === 0 && (
              <circle cx={marker.x} cy={marker.y} r="5" className="map-marker" />
            )}
            <text x={label.x} y={label.y} className="map-label" textAnchor="middle">
              {zone.shortTitle ?? zone.title}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
