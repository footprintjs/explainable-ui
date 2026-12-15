import { useEffect, useRef, useState, type ReactNode } from "react";
import { Junction, Link } from "./Links";
import { styles } from "./styles";

export interface TrailNode {
  title: string;
  detail: string;
  /** Decorative, trusted host element. Never put a control inside this icon. */
  icon: ReactNode;
  heading: string;
  note: string;
}

export interface DecisionTrailModel {
  title: string;
  subtitle: string;
  whyLabel: string;
  afterLabel: string;
  traceLabel: string;
  replayLabel: string;
  groupLabel: string;
  alternateLabel: string;
  alternateTitle: string;
  alternateDetail: string;
  takenLabel: string;
  /** Up to two contemporaneous observations. They never receive causal arrows. */
  observations: readonly TrailNode[];
  source: TrailNode;
  decision: TrailNode;
  outcome: TrailNode;
  /** Later events in recorded order. The final, separate card is the current status. */
  following: readonly TrailNode[];
}

export interface DecisionTrailProps {
  model: DecisionTrailModel;
  /** Change on every new investigation, including another read of the same record. */
  recordKey: string | number;
}

type Step = "source" | "decision" | "outcome" | `observation-${number}` | `following-${number}`;
const back = ["outcome", "decision", "source"] as const;

export function DecisionTrail({ recordKey, model }: DecisionTrailProps) {
  // React converts keys to strings. Keep numeric and text record IDs distinct.
  return <Trail key={`${typeof recordKey}:${recordKey}`} model={model} />;
}

function Trail({ model: m }: { model: DecisionTrailModel }) {
  const [after, setAfter] = useState(false);
  const [selected, select] = useState<Step>("source");
  const [traced, setTraced] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  function cancel() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }
  useEffect(() => cancel, []);

  const facts = new Map<Step, TrailNode>([["outcome", m.outcome]]);
  if (after) m.following.forEach((fact, i) => facts.set(`following-${i}`, fact));
  else {
    facts.set("source", m.source);
    facts.set("decision", m.decision);
    m.observations.forEach((fact, i) => facts.set(`observation-${i}`, fact));
  }
  const active = facts.has(selected) ? selected : after ? "outcome" : "source";
  const note = facts.get(active)!;

  function switchView(next: boolean) {
    cancel();
    setAfter(next);
    select(next ? "outcome" : "source");
  }

  function trace() {
    cancel();
    setAfter(false);
    setTraced(true);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      select("source");
      return;
    }
    select(back[0]);
    timers.current = back.slice(1).map((step, i) => setTimeout(() => select(step), 520 * (i + 1)));
  }

  function node(id: Step, fact: TrailNode, role: string) {
    const start = !after && id === "outcome";
    return <button key={id} type="button" className={"dt-node dt-" + role} data-trail-node={id}
      aria-pressed={active === id} onClick={start ? trace : () => { cancel(); select(id); }}>
      {role !== "diamond" && <span className="dt-icon" aria-hidden="true">{fact.icon}</span>}
      <strong>{fact.title}</strong>
      <small>{fact.detail}</small>
      {start && <span className="dt-badge" aria-hidden="true">×</span>}
    </button>;
  }

  return <section className="fp-decision-trail" data-decision-trail="" aria-label={m.title}
    data-view={after ? "after" : "why"} data-active={active} data-traced={traced && !after}>
    <style>{styles}</style>
    <div className="dt-head">
      <div><h3>{m.title}</h3><small>{m.subtitle}</small></div>
      <button type="button" className="dt-replay" onClick={trace}>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" />
        </svg>{traced ? m.replayLabel : m.traceLabel}
      </button>
    </div>
    <div className="dt-tabs">
      <button type="button" data-trail-view="why" aria-pressed={!after} onClick={() => switchView(false)}>{m.whyLabel}</button>
      <button type="button" data-trail-view="after" aria-pressed={after} onClick={() => switchView(true)}>{m.afterLabel}</button>
    </div>
    <div className="dt-paper">
      <div className="dt-note" data-trail-note="" role="status" aria-atomic="true">
        <b>{note.heading}</b><span>{note.note}</span>
      </div>
      {after ? <div className="dt-sequence">
        {node("outcome", m.outcome, "error")}
        {m.following.map((fact, i) => {
          const last = i === m.following.length - 1;
          return <div key={i} className={"dt-next" + (last ? " dt-last" : "")}>
            {!last && <Link />}
            {node(`following-${i}`, fact, last ? "status" : "event")}
          </div>;
        })}
      </div> : <div className="dt-chart" data-count={m.observations.length}>
        {m.observations.length > 0 && <>
          <div className="dt-group" role="group" aria-label={m.groupLabel}>
            <b>{m.groupLabel}</b>
            {m.observations.map((fact, i) => node(`observation-${i}`, fact, "observation"))}
          </div>
          <Junction single={m.observations.length === 1} />
        </>}
        {node("source", m.source, "source")}
        <Link reverse={traced} />
        {node("decision", m.decision, "diamond")}
        <Junction branches={m} reverse={traced} />
        <div className="dt-fork">
          <div className="dt-node dt-muted">
            <span aria-hidden="true">✓</span><strong>{m.alternateTitle}</strong><small>{m.alternateDetail}</small>
          </div>
          {node("outcome", m.outcome, "error")}
        </div>
      </div>}
    </div>
  </section>;
}
