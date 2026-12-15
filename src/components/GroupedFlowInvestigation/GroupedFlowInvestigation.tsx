import { useMemo, useRef, useState } from "react";
import { useIsomorphicLayoutEffect } from "../../_internal/useIsomorphicLayoutEffect";
import { theme } from "../../theme";
import { GroupedFlowDiagram } from "../GroupedFlowDiagram/GroupedFlowDiagram";
import { projectGroupedFlowDiagram } from "../GroupedFlowDiagram/layout";
import type { GroupedFlowDiagramModel } from "../GroupedFlowDiagram/types";
import { InvestigationPanel, InvestigationPanelView } from "../InvestigationPanel/InvestigationPanel";
import { admitGroupedExplanation, readServiceEntry } from "./serviceWalk/model";
import { ServiceGraph, ServiceStart } from "./serviceWalk/ServiceGraph";
import { useInvestigationQuery } from "../InvestigationPanel/useInvestigationQuery";
import type { InvestigationPort } from "../InvestigationPanel/types";
import { projectInvestigation } from "./projection";
import { DependencyEvidence } from "./DependencyEvidence";
import type { GroupedFlowInvestigationProps } from "./types";
import { RecordedFocusContext } from "../GroupedFlowDiagram/presentation";
import { resolveCoverageMode } from "../InvestigationPanel/coverageMode";
import { supportsRecordedRoot } from "../InvestigationPanel/coverage";
import { Guide } from "./Guide";
import { guideFor, readCauseNote } from "./guidedEvidence";

const action = { font: "inherit", fontSize: 12, border: `1px solid ${theme.border}`, borderRadius: 8, padding: "7px 12px", background: theme.bgElevated, color: theme.textPrimary, cursor: "pointer" };

/** User-initiated investigation over one host-bound recording. No graph storage or causal search lives here. */
export const GroupedFlowInvestigation: {
  (props: GroupedFlowInvestigationProps): import("react").ReactElement;
  /** A wrapper need not implement the optional service view. */
  readonly supportsServiceEntry?: true;
} = Object.assign(function GroupedFlowInvestigation(props: GroupedFlowInvestigationProps) {
  const admitted = useMemo(() => {
    return projectGroupedFlowDiagram(props.definition, { observation: props.observation });
  }, [props.definition, props.observation]);
  const coverageMode = resolveCoverageMode(props.coverageMode);
  if (!coverageMode) return <section className={props.className} style={props.style}>
    <p role="alert">Investigation is unavailable for this coverage mode.</p>
  </section>;
  if (!admitted.model) return <GroupedFlowDiagram definition={props.definition} observation={props.observation} className={props.className} style={props.style} />;
  if (!props.port) return <section className={props.className} style={props.style}>
    <GroupedFlowDiagram definition={admitted.model.definition} observation={props.observation} direction={props.direction} />
    <InvestigationPanel port={null} />
  </section>;
  return <BoundGroupedFlowInvestigation {...props} coverageMode={props.guided ? "directional" : coverageMode} port={props.port} admitted={admitted.model} />;
}, { supportsServiceEntry: true as const });

function BoundGroupedFlowInvestigation({ admitted, port, ...props }: GroupedFlowInvestigationProps & { admitted: GroupedFlowDiagramModel; port: InvestigationPort }) {
  const controller = useInvestigationQuery(port, admitGroupedExplanation);
  const { owner, selected } = controller;
  const ready = selected?.status === "ready" ? selected : undefined;
  const committedResult = useRef<{ owner: object; request: AbortController } | undefined>(undefined);
  useIsomorphicLayoutEffect(() => {
    // Accepted evidence survives a Suspense reveal even though its transport
    // controller was aborted. View actions belong to the committed result.
    committedResult.current = ready ? { owner, request: ready.request } : undefined;
    return () => { committedResult.current = undefined; };
  }, [owner, ready]);
  const [expansion, setExpansion] = useState<{ owner: object; ids: readonly string[] }>();
  const [mode, setMode] = useState<{ request: AbortController; value: "cause" | "impact" }>();
  const [focusCommand, setFocusCommand] = useState<{ request: AbortController; phase: "cause" | "impact"; count: number }>();
  const [view, setView] = useState<{ request: AbortController; whole: boolean }>();
  const [replay, setReplay] = useState(0);
  const activeView = view?.request === ready?.request ? view : undefined;
  const whole = activeView?.whole ?? false;
  const phase = mode && mode.request === selected?.request ? mode.value : "cause";
  const diagramBindings = useRef(new WeakMap<object, number>());
  const nextDiagramBinding = useRef(0);
  const diagramBindingKey = useMemo(() => {
    let key = diagramBindings.current.get(owner);
    if (key === undefined) { key = nextDiagramBinding.current++; diagramBindings.current.set(owner, key); }
    // Reserving an identity for a speculative owner does not invalidate the
    // committed owner's key if that render is abandoned.
    return key;
  }, [owner]);
  const known = useMemo(() => new Map(admitted.definition.nodes.map(node => [node.id, node])), [admitted.definition]);
  const states = useMemo(() => new Map(Object.entries(admitted.nodeStates ?? {})), [admitted]);
  const projected = useMemo(() => ready ? projectInvestigation(admitted.definition, ready.result, phase) : undefined, [admitted.definition, ready, phase]);
  // Keep a small overview readable without opening an unbounded tree.
  const currentIds = expansion?.owner === owner ? expansion.ids
    : props.guided && props.direction !== "TB" && known.size <= 12
    ? admitted.definition.nodes.filter(node => node.kind === "group" && !node.parentId).map(node => node.id) : [];
  const automaticExpansion = useRef<{ request: AbortController; phase: "cause" | "impact" } | undefined>(undefined);
  const needsReveal = ready && (automaticExpansion.current?.request !== ready.request || automaticExpansion.current?.phase !== phase);
  const expandedGroupIds = needsReveal ? [...new Set([...currentIds, ...projected?.groupIds ?? []])] : currentIds;
  useIsomorphicLayoutEffect(() => {
    if (!ready || !needsReveal) return;
    automaticExpansion.current = { request: ready.request, phase };
    setExpansion({ owner, ids: expandedGroupIds });
  });
  const selectedId = controller.selection && known.has(controller.selection) ? controller.selection : null;
  const activeFocusCommand = focusCommand?.request === ready?.request && focusCommand?.phase === phase ? focusCommand : undefined;
  const cameraKey = useMemo(() => ({ owner, request: ready?.request, phase, command: activeFocusCommand, view: activeView }), [owner, ready?.request, phase, activeFocusCommand, activeView]);
  // Frame the returned references and their route paint on every viewport.
  // Ancestor containers reveal membership; their unrelated children do not own
  // the camera. Only an explicit one-card command narrows the recorded view.
  const recordedFitIds = projected?.nodeIds ?? [];
  const focusNodeIds = ready && activeFocusCommand ? selectedId ? [selectedId] : [] : recordedFitIds;
  const choose = (nodeId: string) => {
    if (!known.has(nodeId)) return;
    if (states.get(nodeId) === "failed") controller.query(nodeId);
    else controller.select(nodeId);
  };
  const root = ready?.result.rootCause;
  const guide = useMemo(() => props.guided ? guideFor(admitted, ready?.result, port.attention) : undefined,
    [props.guided, admitted, ready, port]);
  const trail = useMemo(() => phase === "cause" && !whole && guide?.path
    ? new Map(guide.path.map((node, index) => [node.id, index])) : undefined, [guide, phase, whole]);
  const reportedRoot = guide ? !guide.root : props.coverageMode === "directional" && ready && !supportsRecordedRoot(ready.result);
  let mappedRoot = root && known.has(root) ? root : undefined;
  for (let id = mappedRoot; id !== undefined; id = known.get(id)?.parentId) {
    if (states.get(id) === "not-run") { mappedRoot = undefined; break; }
  }
  const summary = selected?.status === "loading" ? "Checking recorded evidence…"
    : ready && mappedRoot ? `${reportedRoot ? "Reported" : "Supported"} cause: ${known.get(mappedRoot)!.label}. ${phase === "cause" ? "The recorded path is highlighted below." : "Showing recorded affected items below."}`
    : ready && root && !known.has(root) ? `The ${reportedRoot ? "reported" : "supported"} cause is not shown in this diagram. No substitute card is labelled.`
    : ready || selected?.status === "error" || selected?.status === "refused" ? "Cause unknown. The available evidence does not support a cause on this diagram."
    : "Select a failed item, or select another item and choose Investigate selected item.";
  const changeView = () => {
    if (!ready || controller.currentOwner.current !== owner || committedResult.current?.owner !== owner || committedResult.current.request !== ready.request) return;
    setView({ request: ready.request, whole: !whole });
  };
  const evidence = <>
    {projected && <div role="status">
      <p>{phase === "cause" ? "Dependency arrows point from an item toward its recorded source. They do not show execution order or prove how a value was used." : "Arrows show returned recorded relationships to linked items, not proof of harm or delivery."}</p>
      {!projected.relationshipsAvailable && <p>{phase === "cause" ? "Backward connections were not provided. References can be shown, but missing links remain unknown." : "Impact connections were not provided. The full effect of these references remains unknown."}</p>}
      {projected.confidence === "incomplete" && <p>Some evidence is missing. The highlighted references do not establish the full dependency picture.</p>}
      {projected.unmapped > 0 && <p>{projected.unmapped} recorded {projected.unmapped === 1 ? "item is" : "items are"} not shown in this diagram. No substitute item has been selected.</p>}
    </div>}
    <InvestigationPanelView port={port} controller={controller} markLabels={props.markLabels} coverageMode={props.coverageMode} showAttention={false} focusExternalRequests={false} showRelationshipOmissions={false} />
    {ready && <DependencyEvidence result={ready.result} direction={phase} labels={port.labels} />}
  </>;
  const entry = readServiceEntry(props.serviceEntry, owner, guide?.issue?.id);
  const walk = ready?.result.serviceWalk;
  const investigation = <>
    {guide ? <Guide key={diagramBindingKey} guide={guide} failed={!!selectedId && states.get(selectedId) === "failed"} selected={selectedId ? known.get(selectedId) : undefined}
      result={ready?.result} status={selected?.status} impact={phase === "impact"}
      note={ready && phase === "cause" && guide.root ? readCauseNote(props.causeNote, owner, ready.nodeId, guide.root.id) : undefined}
      onInspect={node => controller.query(node.id)}
      onImpact={node => {
        if (!ready || committedResult.current?.request !== ready.request || controller.currentOwner.current !== owner) return;
        const request = node.id === ready.nodeId ? ready.request : controller.query(node.id);
        setMode({ request, value: "impact" });
      }}
      replayable={!!trail && projected?.groupIds.every(id => expandedGroupIds.includes(id)) === true}
      onReplay={() => setReplay(value => value + 1)} />
    : <div role="status" aria-label="Cause summary" aria-live="polite" style={{ padding: "12px 16px", border: `1px solid ${theme.border}`, borderRadius: 10, background: theme.bgElevated }}>
      <strong>{summary}</strong>
    </div>}
    {ready && <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <strong>{whole ? "Whole flow" : phase === "cause" ? "Cause focus" : "Impact focus"}</strong>
      <button type="button" style={action} onClick={changeView}>{whole ? "Focus on recorded links" : "Show whole flow"}</button>
      {!guide && !whole && <span style={{ fontSize: 12, color: theme.textSecondary }}>Workflow arrows are hidden so the recorded connections are easier to follow.</span>}
    </div>}
    <RecordedFocusContext.Provider value={{ focused: !!ready && !whole, fitNodeIds: recordedFitIds, guided: !!guide, trail, replay }}>
    <GroupedFlowDiagram key={diagramBindingKey} definition={admitted.definition} observation={props.observation} direction={props.direction}
      selectedNodeId={selectedId} onSelectNode={choose} expandedGroupIds={expandedGroupIds} onExpandedGroupIdsChange={ids => setExpansion({ owner, ids })}
      highlight={projected ? { nodeIds: projected.nodeIds, ...(phase === "cause" && mappedRoot && !reportedRoot ? { rootCauseId: mappedRoot } : {}) } : undefined} recordedRelationships={projected?.relationships}
      focusRequest={ready && (whole || focusNodeIds.length) ? { key: cameraKey, nodeIds: whole ? [] : focusNodeIds } : undefined} />
    </RecordedFocusContext.Provider>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <button type="button" style={action} disabled={!selectedId || selected?.status === "loading" || (!!guide && !guide.available(selectedId))} onClick={() => { if (selectedId) controller.query(selectedId); }}>Investigate selected item</button>
      <button type="button" style={action} disabled={!ready} aria-pressed={phase === "cause"} onClick={() => { if (ready) setMode({ request: ready.request, value: "cause" }); }}>Why it happened</button>
      <button type="button" style={action} disabled={!ready} aria-pressed={phase === "impact"} onClick={() => { if (ready) setMode({ request: ready.request, value: "impact" }); }}>What it affected</button>
      <button type="button" style={action} disabled={!ready || !selectedId} onClick={() => { if (ready) setFocusCommand(previous => ({ request: ready.request, phase, count: (previous?.count ?? 0) + 1 })); }}>Back to selected item</button>
    </div>
    {guide ? <details key={`evidence-${diagramBindingKey}`}><summary style={{ cursor: "pointer", padding: "8px 0" }}>See the recorded evidence</summary>{evidence}</details> : evidence}
  </>;
  const waiting = !controller.selection || (selected?.status === "loading" && selected.nodeId === entry?.nodeId);
  return <section className={props.className} aria-label={props["aria-label"] ?? "Grouped flow investigation"}
    style={{ display: "grid", gap: 16, minWidth: 0, color: theme.textPrimary, fontFamily: theme.fontSans, ...props.style }}>
    {entry && waiting ? <ServiceStart entry={entry} loading={selected?.status === "loading"} start={() => controller.query(entry.nodeId)} />
      : entry && ready?.nodeId === entry.nodeId && walk?.bindingId === entry.reference && !guide?.root
        ? <>
          <div hidden={phase === "impact" || whole}>
            <ServiceGraph key={diagramBindingKey} entry={entry} times={walk}/>
          </div>
          <details>
            <summary style={{ cursor: "pointer", padding: "8px 0" }}>Recorded steps</summary>
            <div style={{ display: "grid", gap: 16, minWidth: 0 }}>{investigation}</div>
          </details>
        </> : investigation}
  </section>;
}
