export { LensControllerProvider, useLensController } from "./workbench";
export type { ReplayAxis, ReplayAxisScale } from './replay/replayAxis';
export type { LensControllerProviderProps, LensRecordingInput, LensControllerOptions, LensController, LensControllerActions, LensPresentationRequest, LensRecordingStatus } from "./workbench";
// Types
export { useLensWorkbench } from "./components/ExplainableShell/LensWorkbench";
export type { LensTheme, LensView, LensCommentaryOptions, LensWorkbenchContextValue, LensWorkbenchActions, LensWorkbenchSurfaces, LensWorkbenchLayout } from "./components/ExplainableShell/LensWorkbench";
export type { LensLayoutDefinition, LensLayoutSurface } from "./model/lensLayout";
export type { FlowchartRenderer, FlowchartOptions } from "./model/flowchart";
export * from "./components/GroupedFlowDiagram";
export * from "./components/DecisionTrail";
export type { StageSnapshot, Size, BaseComponentProps, NarrativeEntry } from "./types";

// Theme
export { FootprintTheme, useFootprintTheme, componentStyles,
  useFootprintComponents, FootprintButton, FootprintTab, FootprintInput,
  FootprintCheckbox, FootprintBadge, FootprintCode, FootprintTooltip, FootprintIcon,
} from "./theme";
export type { FootprintThemeProps, FootprintComponents, FootprintPrimitiveOptions,
  FootprintButtonProps, FootprintInputProps, FootprintCheckboxProps, FootprintBadgeProps,
  FootprintCodeProps, FootprintTooltipProps, FootprintTooltipAdapterProps,
  FootprintIconProps, FootprintIconAdapterProps,
} from "./theme";
export { tokensToCSSVars, defaultTokens, rawDefaults } from "./theme";
export { themePresets, coolDark, coolLight, warmDark, warmLight, paperLight, paperDark } from "./theme";
export { useDarkModeTokens } from "./theme";
// The one-word light/dark switch: `theme="light"` on a standalone component,
// `themeModeVars(mode)` to stamp the same variables on your own wrapper.
export { themeModeVars } from "./theme";
export type { ThemeTokens, ThemePresetName, DarkModeTokensOptions, ThemeMode, ThemeModeProps } from "./theme";

// Core components (zero external deps beyond React)
export { MemoryInspector } from "./components/MemoryInspector";
export type { MemoryInspectorProps } from "./components/MemoryInspector";

export { NarrativeLog } from "./components/NarrativeLog";
export type { NarrativeLogProps } from "./components/NarrativeLog";

export { NarrativeTrace } from "./components/NarrativeTrace";
export type { NarrativeTraceProps } from "./components/NarrativeTrace";

export { GanttTimeline } from "./components/GanttTimeline";
export type { GanttTimelineProps } from "./components/GanttTimeline";

export { SnapshotPanel } from "./components/SnapshotPanel";
export type { SnapshotPanelProps } from "./components/SnapshotPanel";

export { ScopeDiff } from "./components/ScopeDiff";
export type { ScopeDiffProps, DiffEntry } from "./components/ScopeDiff";

export { ResultPanel } from "./components/ResultPanel";
export type { ResultPanelProps } from "./components/ResultPanel";

export { StageDetailPanel, DEFAULT_EXCLUDED_KEYS } from "./components/StageDetailPanel";
export type { StageDetailPanelProps, StageDetailMode, MemoryChange } from "./components/StageDetailPanel";

export { TimeTravelControls, LensReplayControls } from "./components/TimeTravelControls";
export type { TimeTravelControlsProps, TracingRail, ReplayControlsOptions } from "./components/TimeTravelControls";

export { ExplainableShell } from "./components/ExplainableShell";
export type { ExplainableShellProps, TraceTheme, RuntimeSnapshotInput, RecorderView, ShellTab, PanelLabels, DefaultExpanded } from "./components/ExplainableShell";

// Drop-in viewer for a saved recording — `{ snapshot, structure }`, the same
// shape agentfootprint-lens' `observeRecording` reads.
export { TraceViewer } from "./components/TraceViewer/TraceViewer";
export type { TraceViewerProps, Recording, TraceParseError } from "./components/TraceViewer/TraceViewer";

// Composite panels (memory + narrative — self-contained right-panel views)
export { MemoryPanel } from "./components/MemoryPanel";
export type { MemoryPanelProps } from "./components/MemoryPanel";

export { NarrativePanel } from "./components/NarrativePanel";
export type { NarrativePanelProps } from "./components/NarrativePanel";

export { StoryNarrative } from "./components/StoryNarrative";
export type { StoryNarrativeProps } from "./components/StoryNarrative";

// Subflow manifest tree (no ReactFlow dependency — works standalone)
export { SubflowTree } from "./components/FlowchartView/SubflowTree";
export type { SubflowTreeProps, SubflowTreeEntry } from "./components/FlowchartView/SubflowTree";

// Adapters
export { toVisualizationSnapshots, createSnapshots, subflowResultToSnapshots, mergeWritePatch, narrativeFromSnapshot } from "./adapters/fromRuntimeSnapshot";
export type { NarrativeEntry as AdapterNarrativeEntry } from "./adapters/fromRuntimeSnapshot";

// Replay a recording. Two ingredients, two adapters: the SNAPSHOT rebuilds
// the chart's time-travel colouring, the saved STRUCTURE rebuilds the chart
// itself. Neither needs a live executor.
export { overlayFromSnapshot } from "./adapters/overlayFromSnapshot";
export type { SnapshotWithCommitLog, OverlayFromSnapshotOptions } from "./adapters/overlayFromSnapshot";
export { graphFromStructure } from "./adapters/graphFromStructure";
export type { SerializedStructureNode } from "./adapters/graphFromStructure";
export type {
  RuntimeOverlay,
  RuntimeExecutionStep,
} from "./components/FlowchartView/createTraceRuntimeOverlay";
export type { TraceGraph } from "./components/FlowchartView/traceStructureRecorder";

// Utilities — narrative sync, subflow extraction
export { buildEntryRangeIndex, computeRevealedEntryCount, extractSubflowNarrative } from "./utils/narrativeSync";
export type { EntryRangeIndex } from "./utils/narrativeSync";

// ── New components (v2 layout) ──────────────────────────────────────

// Inspector: exact-visit Activity, State and Data Trace.
export { InspectorPanel } from "./components/InspectorPanel/InspectorPanel";
export type { InspectorPanelProps } from "./components/InspectorPanel/InspectorPanel";
export { StageActivityPanel } from "./components/StageActivityPanel";
export type { StageActivityPanelProps } from "./components/StageActivityPanel";
export { projectStageActivity, formatStageActivitySummary } from "./trace/stageActivity";
export type {
  StageActivityInput,
  StageActivityView,
  StageActivityEvent,
  StageActivityVariable,
  StageActivityValue,
  StageActivityWriter,
  StageActivityTraceTarget,
} from "./trace/stageActivity";

// Data Trace: backward causal chain visualization
export { DataTracePanel } from "./components/DataTracePanel/DataTracePanel";
export type { DataTracePanelProps, CausalFrame } from "./components/DataTracePanel/DataTracePanel";
export { TraceWalkCard } from "./components/DataTracePanel/TraceWalkCard";
export type { TraceWalkCardProps } from "./components/DataTracePanel/TraceWalkCard";
export { buildTraceWalk, formatTraceWalk } from "./trace/traceWalk";
export type {
  TraceWalk,
  TraceStop,
  TraceIngredient,
  TraceWalkMissing,
  TraceWalkScope,
  TraceWalkOptions,
} from "./trace/traceWalk";

// Insights: recorder tabs / grid (was "Recorders")
export { InsightPanel } from "./components/InsightPanel/InsightPanel";
export type { InsightPanelProps, InsightConfig } from "./components/InsightPanel/InsightPanel";

// Compact Timeline: dot line → Gantt toggle
export { CompactTimeline } from "./components/CompactTimeline/CompactTimeline";
export type { CompactTimelineProps } from "./components/CompactTimeline/CompactTimeline";

// Composable recording UI — one external JSON recording, one shared cursor,
// exported surfaces, plus an assembled workbench matching the original layout.
export {
  ExplainableProvider,
  useExplainableRun,
  TimelinePanel,
  FlowchartPanel,
  ValueInspector,
  CommentaryPanel,
  TimeTravelBar,
  CompactTimelinePanel,
  SurfaceCollapseHandle,
  ExplainableView,
} from "./components/ExplainableView";
export type {
  ExplainableProviderProps,
  ExplainableRecording,
  ExplainableRecordingInput,
  ExplainableRunContextValue,
  ExplainableViewTheme,
  TimelinePanelProps,
  FlowchartPanelProps,
  ValueInspectorProps,
  CommentaryPanelProps,
  CommentaryRenderContext,
  TimeTravelBarProps,
  CompactTimelinePanelProps,
  SurfaceCollapseHandleProps,
  ExplainableSurface,
  ExplainableViewPreset,
  ExplainableLayoutDefinition,
  ExplainableViewProps,
  ExplainableViewLayout,
  ExplainableViewSlot,
  ExplainableViewSlots,
} from "./components/ExplainableView";

export { projectTraceInvocation } from "./trace/projectTraceInvocation";
export type { TraceInvocationProjection, TraceInvocationOptions } from "./trace/projectTraceInvocation";

// Host-bound, on-demand canonical cause and impact presentation.
export { InvestigationPanel } from "./components/InvestigationPanel/InvestigationPanel";
export type { InvestigationPanelProps, InvestigationPort, InvestigationResult } from "./components/InvestigationPanel/types";

export { GroupedFlowInvestigation } from "./components/GroupedFlowInvestigation";
export type { GroupedFlowInvestigationProps } from "./components/GroupedFlowInvestigation";
export { FailureExplanationView } from "./components/FailureExplanationView";
export type { FailureExplanationViewProps, FailureExplanationDisplay, FailureExplanationDisplaySection, FailureExplanationDisplayFinding } from "./components/FailureExplanationView";
export type { ExplanationText, ExplanationTextPart } from "./displayAdmission/explanationText";
export { checkInvestigationAttention, checkInvestigationExplanation, fitInvestigationExplanation, checkFailureExplanationDisplay, investigationDisplayLimits, failureExplanationDisplayLimits } from "./displayChecks";
export type { DisplayCheckResult, DisplayDiagnostic, DisplayDiagnosticCode, DisplayLimitName, DisplayPath, DisplaySchemaField, DisplayUsage, FitInvestigationExplanationResult, InvestigationAttentionDisplay, InvestigationTextDisplay, InvestigationRelationshipDisplay } from "./displayChecks";

// Recorded-read presentation for custom workflow renderers.
export type { TraceWorkflowOverlay, TraceWorkflowStage, TraceWorkflowRead } from "./trace/traceWorkflowOverlay";

// Canonical investigation wording; host labels remain component presentation data.
export { investigationGapMessage } from "./components/InvestigationPanel/wording";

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
export type { DiagramReplayPosition } from "./components/ExplainableShell/ShellProps";
