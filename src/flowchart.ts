// Flowchart components (require @xyflow/react peer dependency)
// Import from "footprint-explainable-ui/flowchart"
export { FootprintTheme, useFootprintTheme, componentStyles, tokensToCSSVars,
  themeModeVars, useFootprintComponents, FootprintButton, FootprintTab,
  FootprintInput, FootprintCheckbox, FootprintBadge, FootprintCode,
  FootprintTooltip, FootprintIcon,
} from "./theme";
export type { ThemeTokens, ThemeMode, FootprintThemeProps, FootprintComponents,
  FootprintPrimitiveOptions, FootprintButtonProps, FootprintInputProps,
  FootprintCheckboxProps, FootprintBadgeProps, FootprintCodeProps,
  FootprintTooltipProps, FootprintTooltipAdapterProps, FootprintIconProps,
  FootprintIconAdapterProps,
} from "./theme";
export * from "./components/GroupedFlowDiagram";
export * from "./components/DecisionTrail";
//
// v6+: recorder-driven only. The legacy spec-walk path was deleted.
// Drive the chart via `createTraceStructureRecorder` →
// `<TraceFlow graph={...} />` (build-time) or
// `<TracedFlow graph={...} overlay={...} scrubIndex={...} />`
// (build + runtime).

export { StageNode } from "./components/StageNode";
export type { StageNodeData } from "./components/StageNode";

// DEPRECATED (0.38.0, removed next major) — uncontrolled cursor, and
// <SnapshotPanel> / <ExplainableShell> already render what it renders.
export { TimeTravelDebugger } from "./components/TimeTravelDebugger";
export type { TimeTravelDebuggerProps } from "./components/TimeTravelDebugger";

// DEPRECATED (0.38.0, removed next major) — the LEGACY drill pair. It keys
// the drill by the child chart's local `subflowId` (not unique across two
// mounts of the same chart) and never swaps the graph. The modern drill is
// <TracedFlow currentSubflowId> + filterGraphForDrill/buildSubflowBreadcrumb
// below, keyed by the MOUNT NODE'S id.
export { SubflowBreadcrumb } from "./components/FlowchartView";
export type { SubflowBreadcrumbProps } from "./components/FlowchartView";
export { useSubflowNavigation } from "./components/FlowchartView";
export type { SubflowNavigation, BreadcrumbEntry } from "./components/FlowchartView";

// Drill-scope graph filter (top-level view = subflows as single cards).
export { filterGraphForDrill, buildSubflowBreadcrumb } from "./components/FlowchartView";

// Node-collapse transform — hide caller-chosen nodes (edges contract through
// them) and get back what was hidden so the UI can say so. Also available as
// `<TracedFlow collapseNode={...}>`. The predicate is the caller's; this
// library special-cases no id convention.
export { collapseTraceGraph } from "./components/FlowchartView";
export type { CollapsedTraceGraph } from "./components/FlowchartView";

// Subflow manifest tree (no ReactFlow dependency — pure React)
export { SubflowTree } from "./components/FlowchartView";
export type { SubflowTreeProps, SubflowTreeEntry } from "./components/FlowchartView";

// v6.0+ — event-driven trace recorder + xyflow renderer (StructureRecorder
// consumer pattern, no spec-tree post-walk required).
export { createTraceStructureRecorder } from "./components/FlowchartView";
export type {
  MinimalStructureRecorder,
  TraceNode,
  TraceEdge,
  TraceNodeData,
  TraceEdgeData,
  TraceGraph,
  TraceStructureRecorderHandle,
  CreateTraceStructureRecorderOptions,
} from "./components/FlowchartView";

export { TraceFlow, defaultTraceFlowLayout } from "./components/FlowchartView";
export type {
  TraceFlowProps,
  TraceFlowLayout,
  TraceFlowEdgeColors,
} from "./components/FlowchartView";

// v7.0 — runtime overlay recorder + traced (build+runtime) component.
// Pair with createTraceStructureRecorder for the full time-travel
// trace UI without spec-tree post-walks.
export { createTraceRuntimeOverlay, sliceOverlay } from "./components/FlowchartView";
export type {
  MinimalFlowRecorder,
  RuntimeExecutionStep,
  RuntimeOverlay,
  RuntimeOverlaySlice,
  TraceRuntimeOverlayHandle,
  CreateTraceRuntimeOverlayOptions,
} from "./components/FlowchartView";

// The post-hoc twin of createTraceRuntimeOverlay — same overlay, rebuilt
// from a recorded snapshot instead of a live run. Also on the root entry.
export { overlayFromSnapshot } from "./adapters/overlayFromSnapshot";
export type { SnapshotWithCommitLog, OverlayFromSnapshotOptions } from "./adapters/overlayFromSnapshot";

// The post-hoc twin of createTraceStructureRecorder — the same chart, rebuilt
// from a saved `chart.buildTimeStructure` instead of a live build. Also on
// the root entry (drawing a saved run shouldn't need the flowchart subpath).
export { graphFromStructure } from "./adapters/graphFromStructure";
export type { SerializedStructureNode } from "./adapters/graphFromStructure";

export { TracedFlow } from "./components/FlowchartView";
export type { TracedFlowProps, TracedFlowColors } from "./components/FlowchartView";

// Loop-back edge — curves `loopTo` edges along the right margin. Built-in in
// TraceFlow/TracedFlow; exported for consumers that fully replace `edgeTypes`.
export { LoopBackEdge } from "./components/FlowchartView";
// Smart step edge — routes rank-skipping (staggered) edges around skipped nodes.
// Built-in `smartStep`; exported for consumers that fully replace `edgeTypes`.
export { SmartStepEdge } from "./components/FlowchartView";

// Group containers (subflow-as-box, xyflow native nesting via parentId).
export {
  GroupContainerNode,
  SlotPillNode,
  applyGroupLayout,
  createGroupedLayout,
  wrapInMainChartBox,
  createMainChartBoxLayout,
  GROUP_CONTAINER_NODE_TYPE,
  MAIN_CHART_BOX_ID,
} from "./components/FlowchartView";
export type {
  GroupContainerNodeData,
  SlotPillNodeData,
  GroupLayoutOptions,
  MainChartBoxOptions,
} from "./components/FlowchartView";

// Dagre layout — structure-derived spacing; the professor-grade default.
export { dagreTraceLayout, createDagreTraceLayout } from "./components/FlowchartView";
export type {
  DagreTraceLayoutOptions,
  NodeFootprint,
  NodeSizeResolver,
  EdgeWeightResolver,
  EdgeMinLenResolver,
  SiblingOrderResolver,
} from "./components/FlowchartView";

// Post-dagre spine alignment — snaps pure linear successors onto their single
// predecessor's center-x (fixes balanced-mode drift). Opt-in via compose.
export { snapLinearSuccessors, createSnappedDagreLayout } from "./components/FlowchartView";
export type { SnapLinearSuccessorsOptions } from "./components/FlowchartView";

// Group-based layout — longest-path rank bands + span-centered merges, for
// structured flowcharts with staggered merges. Composes with the snap pass.
export { traceGroupLayout, createTraceGroupLayout } from "./components/FlowchartView";
export type { TraceGroupLayoutOptions } from "./components/FlowchartView";

// L8.0 — landing strip exports.
export { createTraceBundle } from "./components/FlowchartView";
export type {
  TraceBundle,
  CreateTraceBundleOptions,
} from "./components/FlowchartView";

export { useTranslator } from "./components/FlowchartView";
export type { TranslatorHandleLike } from "./components/FlowchartView";

export { asStageId, asRuntimeStageId } from "./components/FlowchartView";
export type { StageId, RuntimeStageId } from "./components/FlowchartView";

// L8.1 — NodeView translator + traversal helpers + inspector renderer
export { createNodeViewRecorder } from "./components/FlowchartView";
export type {
  MinimalNodeViewRecorder,
  NodeView,
  NodeViewIndex,
  ExecutionRecord,
  NodeViewRecorderHandle,
  CreateNodeViewRecorderOptions,
} from "./components/FlowchartView";

export {
  walkForward,
  walkBackward,
  backtraceStructural,
  forwardtraceStructural,
} from "./components/FlowchartView";
export type { WalkOptions } from "./components/FlowchartView";

export { NodeInspector } from "./components/FlowchartView";
export type { NodeInspectorProps } from "./components/FlowchartView";

// L8.2 — CommitFlow translator + data-lineage backtrace + inspector
export {
  createCommitFlowRecorder,
  backtraceDataFlow,
} from "./components/FlowchartView";
export type {
  MinimalCommitFlowRecorder,
  CommitView,
  CommitFlowIndex,
  DataDependency,
  CommitFlowRecorderHandle,
  CreateCommitFlowRecorderOptions,
} from "./components/FlowchartView";

export { CommitInspector } from "./components/FlowchartView";
export type { CommitInspectorProps } from "./components/FlowchartView";

// L8.3 — series-parallel chain tree builders + git-log swim-lane renderer
export {
  structureAsChainTree,
  buildCommitChainTree,
} from "./components/FlowchartView";
export type {
  StructureChain,
  StructureChainLeaf,
  CommitChain,
  CommitChainLeaf,
  ChainTreeOptions,
} from "./components/FlowchartView";

export { CommitChainView } from "./components/FlowchartView";
export type { CommitChainViewProps } from "./components/FlowchartView";

// L8.4 — composed shell wiring the full L8 stack into a master/detail UI
export { TraceExplorerShell } from "./components/FlowchartView";
export type {
  TraceExplorerShellProps,
  TraceExplorerSlots,
  ChainSlotProps,
  CommitInspectorSlotProps,
  NodeInspectorSlotProps,
  SliderSlotProps,
} from "./components/FlowchartView";

// L8.5 — time-travel cursor slider (ONE-CURSOR model)
export { RunSlider } from "./components/FlowchartView";
export type { RunSliderProps } from "./components/FlowchartView";

export { GroupedFlowInvestigation } from "./components/GroupedFlowInvestigation";
export type { GroupedFlowInvestigationProps } from "./components/GroupedFlowInvestigation";

// Recorded-read presentation for custom workflow renderers.
export type { TraceWorkflowOverlay, TraceWorkflowStage, TraceWorkflowRead } from "./trace/traceWorkflowOverlay";

export { IsometricStageNode, IsometricEdge, IsometricGrid, createIsometricTraceLayout, isometricTraceLayout, ISOMETRIC_NODE_WIDTH, ISOMETRIC_NODE_HEIGHT } from "./components/FlowchartView";
export type { IsometricTraceLayoutOptions } from "./components/FlowchartView";
export type { FlowchartRenderer, FlowchartOptions } from "./model/flowchart";

export { createRecordingSource, prepareSubflow, createSubflowWorkerPreparation, attachSubflowWorker, resolveProgressiveRenderingOptions } from "./progressiveRendering";
export type { ProgressiveRenderingOptions, SubflowLoadRequest, LoadedSubflow, PreparedSubflow, SubflowLoadState,
  RecordingSourceSnapshot, RecordingSourceOptions, RecordingSourceUpdate, RecordingSource, LiveRecordingSource, PreparationWorker, SubflowWorkerPreparation } from "./progressiveRendering";
export { FootprintLoadStatus } from "./theme";
export type { FootprintLoadStatusProps, FootprintLoadStatusAdapterProps } from "./theme";


// Shared diagram presentation for application state and recorded replay.
export { createDiagramAppearanceReader } from "./model/diagram";
export type { DiagramAppearanceChange, DiagramAppearanceReader, DiagramVisualProps } from "./model/diagram";
export { DiagramNodeAppearance, DiagramEdgeAppearance } from "./components/DiagramAppearance";
export type { DiagramNodeAppearanceProps, DiagramEdgeAppearanceProps, DiagramAppearance, DiagramObjectAppearance, DiagramProgress } from "./components/DiagramAppearance";
export type { DiagramPoint, DiagramGeometry, DiagramNodeGeometry, DiagramDrawings, DiagramDrawingProps } from "./components/DiagramDrawing";
