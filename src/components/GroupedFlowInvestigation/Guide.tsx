import { useRef, useState, type CSSProperties } from "react";
import { theme } from "../../theme";
import type { VisualInvestigationResult } from "../InvestigationPanel/visualTypes";
import type { FlowDiagramNode } from "../GroupedFlowDiagram/types";
import { DiagramIcon } from "../GroupedFlowDiagram/icons";
import type { guideFor, readCauseNote } from "./guidedEvidence";

const row: CSSProperties = { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 };
const action: CSSProperties = { font: "inherit", fontSize: 14, fontWeight: 600, color: theme.textPrimary,
  background: theme.bgElevated, border: `1px solid ${theme.border}`, borderRadius: 10, padding: "10px 14px",
  minHeight: 44, maxWidth: "100%", overflowWrap: "anywhere", cursor: "pointer" };

interface Props {
  readonly guide: ReturnType<typeof guideFor>;
  readonly note: ReturnType<typeof readCauseNote>;
  readonly failed: boolean;
  readonly status?: "loading" | "ready" | "refused" | "error";
  readonly result?: VisualInvestigationResult;
  readonly selected?: FlowDiagramNode;
  readonly impact: boolean;
  readonly replayable: boolean;
  readonly onInspect: (node: FlowDiagramNode) => void;
  readonly onImpact: (node: FlowDiagramNode) => void;
  readonly onReplay: () => void;
}

function impactText(result: VisualInvestigationResult) {
  const count = result.impact.nodes.filter(id => id !== result.nodeId).length;
  const incomplete = result.impact.confidence !== "complete" || result.impact.gaps.length > 0;
  if (!count && incomplete) return "The effects are still unknown.";
  return (count ? `${count} linked ${count === 1 ? "step" : "steps"} in this record.` : "No further step is recorded here.") +
    (incomplete ? " Some effects may be missing." : "");
}

/** A short reading aid above the live diagram. Technical evidence stays available below. */
export function Guide({ guide: { issue, root, path, available }, selected, result, note, status, impact, ...actions }: Props) {
  const origin = !impact && result ? root : undefined;
  const statusRef = useRef<HTMLDivElement>(null);
  const [replayed, setReplayed] = useState<VisualInvestigationResult>();
  const start = !status && (selected ? available(selected.id) ? selected : undefined : issue);
  const activate = (node: FlowDiagramNode, action: (node: FlowDiagramNode) => void) => {
    statusRef.current?.focus({ preventScroll: true });
    action(node);
  };
  const multiple = result?.backward?.confidence === "complete" && !result.backward.gaps.length &&
    result.alternatives.filter(id => id !== result.nodeId).length > 1;
  const title = status === "loading" ? "Checking the saved steps…"
    : result && impact ? `Steps linked to ${selected?.label ?? "this step"}`
    : impact && status ? "The effects are still unknown."
    : origin ? `${actions.failed ? "Why it stopped" : "Recorded source"} · ${origin.label}`
    : multiple ? "Several possible reasons"
    : status ? "The reason is still unknown"
    : start ? start.label : "Where did it stop?";
  const text = status === "loading" ? undefined
    : result && impact ? impactText(result)
    : impact && status ? "We couldn’t check which steps were affected."
    : origin ? note?.text ?? "The recorded trail leads here. See the linked steps below."
    : multiple ? "The record does not single out one cause."
    : status ? "This record doesn't establish a cause. Check the original response before acting."
    : start ? "Follow the recorded steps back from here." : "Open a group or choose a failed step to see why.";
  const icon = origin ?? (impact ? selected : start || selected);
  return <section aria-label="Follow the recorded steps" style={{ ...row, justifyContent: "space-between",
    borderRadius: 14, background: theme.bgElevated, padding: 16, border: `1px solid ${origin ? theme.warning : theme.border}` }}>
    <style>{`@media (prefers-reduced-motion: no-preference) {
      @keyframes fp-guided-reveal { 0% { stroke-dashoffset: 8; opacity: 0 } 15%,80% { opacity: 1 } 100% { stroke-dashoffset: -92; opacity: 0 } }
      @keyframes fp-guided-walk { 0% { offset-distance: 8%; opacity: 0 } 25%,75% { opacity: 1 } 100% { offset-distance: 92%; opacity: 0 } }
      .fp-guided-prints { animation: fp-guided-walk 800ms ease-in-out 1 both }
      .fp-guided-hop { animation: fp-guided-reveal 800ms ease-in-out 1 both }
    }`}</style>
    <div ref={statusRef} tabIndex={-1} role="status" aria-label={impact ? "Impact summary" : "Cause summary"} aria-live="polite" style={{ flex: "1 1 280px", minWidth: 0, overflowWrap: "anywhere" }}>
      <div style={{ ...row, flexWrap: "nowrap" }}>
        <DiagramIcon icon={icon?.icon ?? "flow"} style={{ color: origin ? theme.warning : theme.tracing, flexShrink: 0 }} />
        <strong style={{ fontSize: 18 }}>{title}</strong>
      </div>
      {text && <div style={{ fontSize: 15, lineHeight: 1.5, marginTop: 6 }}>{text}</div>}
      {origin && path && result && replayed === result && <ol aria-label="Recorded steps from the problem to its source"
        style={{ ...row, listStyle: "none", padding: 0, margin: "8px 0 0", fontSize: 14 }}>
        {path.map((n, index) => <li key={n.id} style={{ maxWidth: "100%" }}>
          {index > 0 && <span aria-hidden="true">↳ </span>}{n.label}
        </li>)}
      </ol>}
      {origin && note?.nextStep && <div style={{ fontSize: 14, marginTop: 6 }}><strong>Next step</strong> · {note.nextStep}</div>}
    </div>
    <div style={row}>
      {start && start.kind !== "group" && <button type="button" style={{ ...action, background: theme.textPrimary, color: theme.bgElevated }} onClick={() => activate(start, actions.onInspect)}>Show me why</button>}
      {origin && path && path.length > 1 && actions.replayable &&
        <button type="button" style={action} onClick={() => { setReplayed(result); actions.onReplay(); }}>Replay the trail</button>}
      {origin && origin.kind !== "group" && <button type="button" style={{ ...action, background: theme.textPrimary, color: theme.bgElevated }} onClick={() => activate(origin, actions.onImpact)}>What did {origin.label} affect?</button>}
      {status && status !== "loading" && issue && (impact || selected?.id !== issue.id) &&
        <button type="button" style={action} onClick={() => activate(issue, actions.onInspect)}>Back to {issue.label}</button>}
    </div>
  </section>;
}
