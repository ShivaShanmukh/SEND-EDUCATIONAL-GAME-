import { useState } from "react";
import type { ReactElement } from "react";
import type { ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";

type Subject = "geography" | "history";

interface Props {
  zones: readonly ZoneContent[];
  progress: Readonly<Record<string, readonly string[]>>;
  onSelectZone: (zoneId: string) => void;
  onReset: () => void;
}

function lessonStatus(
  zone: ZoneContent,
  progress: Props["progress"],
): string {
  const done = (progress[zone.id] ?? []).length;
  if (done === 0) return UI_TEXT.statusNotStarted;
  if (done >= zone.interactions.length) return UI_TEXT.statusRestored;
  return UI_TEXT.statusInProgress;
}

/**
 * Slim shortcut panel beside the living map — pure navigation, never a gate.
 * Subject then lesson; choosing a lesson jumps straight into that zone.
 * Quiet on purpose: the map stays the primary experience. The reset is
 * two-step so one stray tap can never wipe a student's restored map.
 */
export function SubjectPanel({
  zones,
  progress,
  onSelectZone,
  onReset,
}: Props): ReactElement {
  const [subject, setSubject] = useState<Subject>("geography");
  const [confirmingReset, setConfirmingReset] = useState(false);
  const lessons = zones.filter((zone) => zone.subject === subject);

  return (
    <aside className="subject-panel" aria-label={UI_TEXT.panelTitle}>
      <h2 className="subject-panel-title">{UI_TEXT.panelTitle}</h2>
      <label className="panel-field">
        <span className="panel-field-label">{UI_TEXT.subjectLabel}</span>
        <select
          className="panel-select"
          value={subject}
          onChange={(e) => setSubject(e.target.value as Subject)}
        >
          <option value="geography">{UI_TEXT.subjectGeography}</option>
          <option value="history">{UI_TEXT.subjectHistory}</option>
        </select>
      </label>
      <label className="panel-field">
        <span className="panel-field-label">{UI_TEXT.lessonLabel}</span>
        <select
          className="panel-select"
          value=""
          onChange={(e) => {
            if (e.target.value !== "") onSelectZone(e.target.value);
          }}
        >
          <option value="">{UI_TEXT.lessonPlaceholder}</option>
          {lessons.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {`${zone.title} — ${lessonStatus(zone, progress)}`}
            </option>
          ))}
        </select>
      </label>
      <div className="reset-area">
        {confirmingReset ? (
          <div role="group" aria-label={UI_TEXT.resetButton} className="reset-confirm">
            <p className="reset-question">{UI_TEXT.resetQuestion}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setConfirmingReset(false);
                onReset();
              }}
            >
              {UI_TEXT.resetConfirm}
            </button>
            <button
              type="button"
              className="btn btn-choice"
              onClick={() => setConfirmingReset(false)}
            >
              {UI_TEXT.resetCancel}
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setConfirmingReset(true)}
          >
            {UI_TEXT.resetButton}
          </button>
        )}
      </div>
    </aside>
  );
}
