import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { BlackoutStreetArt } from "./BlackoutStreetArt";
import { CitySkylineArt } from "./CitySkylineArt";
import { HeadlandStackArt } from "./HeadlandStackArt";
import { HighlandRiseArt } from "./HighlandRiseArt";
import { IndustryArt } from "./IndustryArt";
import { RiverDrawPath } from "./RiverDrawPath";
import { RomanWallArt } from "./RomanWallArt";
import { TudorVillageArt } from "./TudorVillageArt";

const PREVIEW_RIVER = [
  { x: 15, y: 68 },
  { x: 55, y: 38 },
  { x: 95, y: 58 },
  { x: 135, y: 30 },
  { x: 185, y: 44 },
];

interface Props {
  zoneId: string;
  progress: number;
  total: number;
}

/**
 * Close-up of a zone's map metaphor, shown after each restored piece so the
 * newest layer visibly arrives. Mounts one step behind, then advances, so
 * the crossfade/draw transition actually plays.
 */
export function ZoneProgressPreview({
  zoneId,
  progress,
  total,
}: Props): ReactElement | null {
  const [shown, setShown] = useState(Math.max(progress - 1, 0));
  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => setShown(progress)),
    );
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  let art: ReactElement | null = null;
  switch (zoneId) {
    case "river-system":
      art = <RiverDrawPath points={PREVIEW_RIVER} progress={shown} total={total} strokeWidth={6} />;
      break;
    case "tudor-everyday-life":
      art = (
        <g transform="translate(100 78) scale(1.7)">
          <TudorVillageArt progress={shown} />
        </g>
      );
      break;
    case "mountains-highlands":
      art = (
        <g transform="translate(100 82) scale(1.8)">
          <HighlandRiseArt progress={shown} />
        </g>
      );
      break;
    case "roman-britain":
      art = (
        <g transform="translate(20 66)">
          <RomanWallArt length={160} progress={shown} total={total} height={16} />
        </g>
      );
      break;
    case "coasts":
      art = (
        <g transform="translate(100 70) scale(2)">
          <HeadlandStackArt progress={shown} />
        </g>
      );
      break;
    case "towns-and-cities":
      art = (
        <g transform="translate(100 74) scale(2)">
          <CitySkylineArt progress={shown} />
        </g>
      );
      break;
    case "industrial-revolution":
      art = (
        <g transform="translate(100 58) scale(1.9)">
          <IndustryArt progress={shown} />
        </g>
      );
      break;
    case "wwii-home-front":
      art = (
        <g transform="translate(100 74) scale(2.2)">
          <BlackoutStreetArt progress={shown} />
        </g>
      );
      break;
    default:
      return null;
  }
  return (
    <svg viewBox="0 0 200 90" className="zone-preview" aria-hidden="true">
      {art}
    </svg>
  );
}
