import type { ReactElement } from "react";
import { HIGHLAND_ART } from "./highlands";
import { RIVER_ART } from "./rivers";
import { ROMAN_ART } from "./romans";
import { TUDOR_ART } from "./tudor";

const ART: Record<string, ReactElement> = {
  ...RIVER_ART,
  ...TUDOR_ART,
  ...HIGHLAND_ART,
  ...ROMAN_ART,
};

interface IllustrationProps {
  id: string;
  alt: string;
  className?: string;
}

/**
 * Renders a named illustration from the registry. Zone JSON references
 * illustrations by id, so content stays decoupled from React components.
 */
export function Illustration({
  id,
  alt,
  className,
}: IllustrationProps): ReactElement | null {
  const art = ART[id];
  if (art === undefined) return null;
  return (
    <svg
      viewBox="0 0 200 140"
      role="img"
      aria-label={alt}
      className={className ?? "illustration"}
    >
      {art}
    </svg>
  );
}

export function hasIllustration(id: string): boolean {
  return id in ART;
}
