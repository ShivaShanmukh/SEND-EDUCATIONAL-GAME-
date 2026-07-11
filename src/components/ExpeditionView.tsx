import { useRef, useState } from "react";
import type { ReactElement } from "react";
import type { ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";
import type { InteractionResult, SessionState } from "../engine/adaptive";
import { stopChallenge } from "../engine/expedition";
import { RichText } from "./interactions/shared";
import { TaskBody } from "./ZoneView";

interface Props {
  stops: readonly ZoneContent[];
  session: SessionState;
  completedStops: number;
  onResult: (result: InteractionResult) => void;
  onStopComplete: () => void;
  onBackToMap: () => void;
}

type Phase = "brief" | "task" | "stop-done";

/**
 * The capstone journey across every restored zone. Same calm pattern as a
 * zone — brief, task, gentle feedback — with recall sets from whole zones.
 * There is no lose state: the stakes live in the story, never in failure.
 */
export function ExpeditionView({
  stops,
  session,
  completedStops,
  onResult,
  onStopComplete,
  onBackToMap,
}: Props): ReactElement {
  const [phase, setPhase] = useState<Phase>("brief");
  const [taskIndex, setTaskIndex] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const wrongRef = useRef(0);
  const hintUsedRef = useRef(false);
  const startRef = useRef(Date.now());

  const finished = completedStops >= stops.length;
  const stop = finished ? undefined : stops[completedStops];
  const tasks = stop === undefined ? [] : stopChallenge(stop);
  const current = tasks[taskIndex];

  const beginTask = (): void => {
    startRef.current = Date.now();
    setHintShown(session.autoHint);
    setPhase("task");
  };

  const completeTask = (): void => {
    if (current === undefined) return;
    onResult({
      interactionId: current.id,
      type: current.type,
      wrongAttempts: wrongRef.current,
      hintUsed: hintUsedRef.current,
      durationMs: Date.now() - startRef.current,
    });
    wrongRef.current = 0;
    hintUsedRef.current = false;
    setHintShown(false);
    if (taskIndex + 1 < tasks.length) {
      startRef.current = Date.now();
      setTaskIndex(taskIndex + 1);
      setHintShown(session.autoHint);
    } else {
      setPhase("stop-done");
    }
  };

  const nextStop = (): void => {
    setTaskIndex(0);
    setPhase("brief");
    onStopComplete();
  };

  return (
    <section className="zone-view expedition-view">
      <header className="zone-header">
        <button type="button" className="btn btn-quiet" onClick={onBackToMap}>
          ← {UI_TEXT.backToMap}
        </button>
        <h1>{UI_TEXT.expeditionTitle}</h1>
        {phase === "task" && current !== undefined && !hintShown && (
          <button
            type="button"
            className="btn btn-hint"
            onClick={() => {
              hintUsedRef.current = true;
              setHintShown(true);
            }}
          >
            {UI_TEXT.hint}
          </button>
        )}
      </header>
      {finished ? (
        <div className="panel restored-panel">
          <p className="restored-lead">{UI_TEXT.expeditionFinished}</p>
          <button type="button" className="btn btn-primary" onClick={onBackToMap} autoFocus>
            {UI_TEXT.backToMap}
          </button>
        </div>
      ) : phase === "brief" && stop !== undefined ? (
        <div className="panel teach-panel">
          <h2>
            {UI_TEXT.expeditionStopHeading(
              completedStops + 1,
              stops.length,
              stop.title,
            )}
          </h2>
          <p className="teach-text">
            {completedStops === 0 ? UI_TEXT.expeditionIntro : UI_TEXT.expeditionTaskIntro}
          </p>
          <button type="button" className="btn btn-primary" onClick={beginTask} autoFocus>
            {UI_TEXT.expeditionBegin}
          </button>
        </div>
      ) : phase === "task" && current !== undefined && stop !== undefined ? (
        <div className={`panel task-panel subject-${stop.subject}`}>
          <h2>{current.title}</h2>
          {hintShown && (
            <p className="hint-text" role="note">
              <RichText text={current.hint} />
            </p>
          )}
          <TaskBody
            key={`${stop.id}-${current.id}`}
            interaction={current}
            session={session}
            onWrong={() => {
              wrongRef.current += 1;
            }}
            onComplete={completeTask}
          />
        </div>
      ) : (
        <div className="panel restored-panel">
          <p className="restored-lead">{UI_TEXT.expeditionStopDone}</p>
          <button type="button" className="btn btn-primary" onClick={nextStop} autoFocus>
            {UI_TEXT.expeditionNextStop}
          </button>
        </div>
      )}
    </section>
  );
}
