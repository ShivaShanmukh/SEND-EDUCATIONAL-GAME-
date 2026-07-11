import { useRef, useState } from "react";
import type { ReactElement } from "react";
import type { Interaction, ZoneContent } from "../content/types";
import { UI_TEXT } from "../content/uiText";
import { chooseNext } from "../engine/adaptive";
import type { InteractionResult, SessionState } from "../engine/adaptive";
import { Illustration } from "../illustrations";
import { CauseEffect } from "./interactions/CauseEffect";
import { DragOrder } from "./interactions/DragOrder";
import { ImageMatch } from "./interactions/ImageMatch";
import { RichText } from "./interactions/shared";
import { Sort } from "./interactions/Sort";
import { ZoneProgressPreview } from "./map/ZoneProgressPreview";

interface Props {
  zone: ZoneContent;
  session: SessionState;
  completedIds: readonly string[];
  onInteractionComplete: (interactionId: string, result: InteractionResult) => void;
  onBackToMap: () => void;
}

type Phase = "teach" | "task" | "restored";

export function TaskBody(props: {
  interaction: Interaction;
  session: SessionState;
  onWrong: () => void;
  onComplete: () => void;
}): ReactElement {
  const { interaction, session, onWrong, onComplete } = props;
  const common = { difficulty: session.difficulty, onWrong, onComplete };
  switch (interaction.type) {
    case "drag-order":
      return <DragOrder interaction={interaction} {...common} />;
    case "sort":
      return <Sort interaction={interaction} {...common} />;
    case "image-match":
      return <ImageMatch interaction={interaction} {...common} />;
    case "cause-effect":
      return <CauseEffect interaction={interaction} {...common} />;
  }
}

/** Runs a zone as the same predictable sequence every time:
 *  teaching chunk → task → "piece restored" → next. */
export function ZoneView({
  zone,
  session,
  completedIds,
  onInteractionComplete,
  onBackToMap,
}: Props): ReactElement {
  const remaining = zone.interactions.filter((i) => !completedIds.includes(i.id));
  const [currentId, setCurrentId] = useState<string | undefined>(
    () => chooseNext(session, remaining)?.id,
  );
  const [phase, setPhase] = useState<Phase>("teach");
  const [hintShown, setHintShown] = useState(false);
  const wrongRef = useRef(0);
  const hintUsedRef = useRef(false);
  const startRef = useRef(Date.now());
  const current = zone.interactions.find((i) => i.id === currentId);

  const beginTask = (): void => {
    startRef.current = Date.now();
    setHintShown(session.autoHint);
    setPhase("task");
  };

  const completeTask = (): void => {
    if (current === undefined) return;
    onInteractionComplete(current.id, {
      interactionId: current.id,
      type: current.type,
      wrongAttempts: wrongRef.current,
      hintUsed: hintUsedRef.current,
      durationMs: Date.now() - startRef.current,
    });
    setPhase("restored");
  };

  const nextPiece = (): void => {
    const next = chooseNext(session, remaining);
    wrongRef.current = 0;
    hintUsedRef.current = false;
    setHintShown(false);
    setCurrentId(next?.id);
    setPhase("teach");
  };

  const zoneDone = remaining.length === 0;
  return (
    <section className={`zone-view subject-${zone.subject}`}>
      <header className="zone-header">
        <button type="button" className="btn btn-quiet" onClick={onBackToMap}>
          ← {UI_TEXT.backToMap}
        </button>
        <h1>{zone.title}</h1>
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
      {phase === "restored" || current === undefined ? (
        <div className="panel restored-panel">
          <ZoneProgressPreview
            zoneId={zone.id}
            progress={completedIds.length}
            total={zone.interactions.length}
          />
          <p className="restored-lead">
            {zoneDone ? UI_TEXT.zoneComplete(zone.title) : UI_TEXT.pieceRestored}
          </p>
          {zoneDone ? (
            <>
              <p>{UI_TEXT.zoneCompleteHint}</p>
              <button type="button" className="btn btn-primary" onClick={onBackToMap} autoFocus>
                {UI_TEXT.backToMap}
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={nextPiece} autoFocus>
              {UI_TEXT.nextPiece}
            </button>
          )}
        </div>
      ) : phase === "teach" ? (
        <div className="panel teach-panel">
          <h2>{current.title}</h2>
          <Illustration id={current.illustration} alt={current.illustrationAlt} />
          <p className="teach-text">
            <RichText text={current.teaching} />
          </p>
          <button type="button" className="btn btn-primary" onClick={beginTask} autoFocus>
            {UI_TEXT.start}
          </button>
        </div>
      ) : (
        <div className="panel task-panel">
          <h2>{current.title}</h2>
          {hintShown && (
            <p className="hint-text" role="note">
              <RichText text={current.hint} />
            </p>
          )}
          <TaskBody
            key={current.id}
            interaction={current}
            session={session}
            onWrong={() => {
              wrongRef.current += 1;
            }}
            onComplete={completeTask}
          />
        </div>
      )}
    </section>
  );
}
