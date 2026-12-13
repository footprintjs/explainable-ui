import { useContext, useId, type CSSProperties } from "react";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { GroupContainerNode } from "../GroupContainerNode";
import { theme } from "../../theme";
import { RecordedFocusContext } from "./presentation";
import { DiagramIcon } from "./icons";
import type { PositionedFlowDiagramNode } from "./types";
import type { RecordedPort } from "./recordedRouting";

export interface DiagramNodeData extends Record<string, unknown> {
  item: PositionedFlowDiagramNode;
  caption: string;
  selected: boolean;
  direction: "LR" | "TB";
  onToggle(id: string): void;
  onSelect(id: string): void;
  canToggle: boolean;
  recordedPorts?: readonly RecordedPort[];
}
export type DiagramReactNode = Node<DiagramNodeData>;
const statusText = { unknown: "Status unknown", running: "Running", completed: "Completed", failed: "Failed", "not-run": "Not run (recorded)" };
const smallButton: CSSProperties = { font: "inherit", border: `1px solid ${theme.border}`, borderRadius: 8, padding: "5px 10px", background: theme.bgElevated, color: theme.textPrimary, cursor: "pointer" };

function DependencyHandles({ ports = [] }: { ports?: readonly RecordedPort[] }) {
  return <>{ports.map(port => <Handle key={port.id} id={port.id} type={port.type} data-recorded-port={port.id}
    position={{ left: Position.Left, right: Position.Right, top: Position.Top, bottom: Position.Bottom }[port.side]} isConnectable={false}
    style={{ opacity: 0, pointerEvents: "none", ...(port.side === "top" || port.side === "bottom" ? { left: port.offset } : { top: port.offset }) }} />)}</>;
}

function CauseBadge({ item }: { item: PositionedFlowDiagramNode }) {
  const { guided } = useContext(RecordedFocusContext);
  if (!item.isRootCause && (!item.containsRootCause || (guided && item.expanded))) return null;
  return <span style={{ position: "absolute", zIndex: 2, top: -12, left: 10, padding: "4px 9px", borderRadius: 7,
    fontSize: 11, lineHeight: "16px", fontWeight: 700, color: item.isRootCause ? theme.bg : theme.textSecondary,
    background: item.isRootCause ? theme.textPrimary : theme.bgElevated, border: `1px solid ${guided ? theme.warning : theme.tracing}`, pointerEvents: "none" }}>
    {item.isRootCause ? "Supported cause" : "Cause inside"}
  </span>;
}

export function DiagramGroupNode(props: NodeProps<DiagramReactNode>) {
  const d = props.data, item = d.item;
  const statusId = useId();
  const action = <button type="button" className="nodrag nopan" style={smallButton} disabled={!d.canToggle}
    aria-label={`Collapse ${item.node.label}${d.caption ? ` · ${d.caption}` : ""}`} aria-expanded="true" aria-describedby={statusId}
    onClick={event => { event.stopPropagation(); d.onToggle(item.node.id); }}>Collapse</button>;
  const { guided } = useContext(RecordedFocusContext);
  const text = [d.caption, guided && item.state === "unknown" ? `${item.childCount} step${item.childCount === 1 ? "" : "s"}` : statusText[item.state], item.recordedIssueCount ? `${item.recordedIssueCount} recorded issue${item.recordedIssueCount === 1 ? "" : "s"} inside` : "", item.containsSelection ? "Selection inside" : ""].filter(Boolean).join(" · ");
  return <div data-node-id={item.node.id} data-state={item.state} data-highlighted={item.highlighted} data-selected={d.selected} data-expanded="true" style={{ position: "relative", width: "100%", height: "100%" }}>
    <GroupContainerNode {...props} data={{ label: item.node.label, headerMode: "expandable", iconContent: <DiagramIcon icon={item.node.icon ?? "flow"} style={{ width: 22, height: 22, color: theme.nodeMain }} />,
      headerAction: action, statusLabel: text, statusLabelId: statusId, handleDirection: d.direction, highlighted: item.highlighted, compactHeader: true,
      error: item.state === "failed", done: item.state === "completed", active: item.state === "running" }} />
    <DependencyHandles ports={d.recordedPorts} />
    <CauseBadge item={item} />
  </div>;
}

export function DiagramItemNode({ data: d }: NodeProps<DiagramReactNode>) {
  const item = d.item, node = item.node, group = node.kind === "group", decision = node.kind === "decision";
  const statusId = useId();
  const { guided } = useContext(RecordedFocusContext);
  const source = guided && item.isRootCause;
  const border = item.state === "failed" ? theme.error : source ? theme.warning : item.highlighted ? theme.tracing : group ? theme.nodeMain : theme.border;
  const caption = d.caption ? ` · ${d.caption}` : "";
  const action = group ? `Expand ${node.label}${caption}` : `Select ${node.label}${caption}`;
  return <div data-node-id={node.id} data-state={item.state} data-highlighted={item.highlighted} data-selected={d.selected}
    style={{ position: "relative", width: item.width, height: item.height, color: theme.textPrimary,
      filter: item.highlighted ? "drop-shadow(0 0 9px color-mix(in srgb, var(--fp-tracing, #0d9488) 25%, transparent))" : undefined }}>
    <Handle type="target" position={d.direction === "LR" ? Position.Left : Position.Top} isConnectable={false} />
    <button type="button" className="nodrag nopan" aria-label={action} aria-describedby={`${statusId}${decision ? ` ${statusId}-decision` : ""}`} aria-expanded={group ? false : undefined} aria-pressed={group ? undefined : d.selected}
      disabled={group && (!item.childCount || !d.canToggle)} title={node.description ? `${node.label}. ${node.description}` : node.label}
      onClick={event => { event.stopPropagation(); group ? d.onToggle(node.id) : d.onSelect(node.id); }}
      style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: guided ? 4 : 7,
        padding: guided ? "9px 14px" : "12px 18px", fontFamily: theme.fontSans, cursor: "pointer", color: "inherit",
        borderWidth: 2, borderStyle: group || item.state === "not-run" ? "dashed" : "solid", borderColor: border, borderRadius: 16,
        background: theme.bgElevated, boxShadow: "0 7px 20px rgba(0, 0, 0, 0.03137255)",
        outline: source ? `3px solid ${theme.warning}` : d.selected ? `3px solid ${theme.tracing}` : undefined, outlineOffset: 4 }}>
      <DiagramIcon icon={node.icon ?? (group ? "flow" : guided && decision ? "decision" : "step")} style={{ color: item.state === "not-run" ? theme.textMuted : theme.warning }} />
      {decision && <span id={`${statusId}-decision`} style={{ fontSize: 10, lineHeight: "12px", color: theme.textSecondary }}><span aria-hidden="true">◇ </span>Decision</span>}
      <strong style={{ fontSize: 18, lineHeight: 1.2, maxWidth: "100%", maxHeight: group ? 22 : 44, ...(guided && !group ? { flexShrink: 0 } : {}), overflow: "hidden", overflowWrap: "anywhere", ...(group ? { whiteSpace: "nowrap", textOverflow: "ellipsis" } : {}) }}>{node.label}</strong>
      {d.caption && <span style={{ fontSize: 10, color: theme.textSecondary }}>{d.caption}</span>}
      <span id={statusId} style={{ fontSize: group ? 11 : 12, color: item.state === "failed" ? theme.error : theme.textSecondary }}>{statusText[item.state]}{group ? ` · ${item.childCount ? `${item.childCount} items inside` : "Step information unavailable"}` : ""}</span>
      {group && (item.recordedIssueCount > 0 || item.containsSelection) && <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 6px", fontSize: 10 }}>
        {item.recordedIssueCount > 0 && <span style={{ color: theme.error }}>{item.recordedIssueCount} recorded issue{item.recordedIssueCount === 1 ? "" : "s"} inside</span>}
        {item.containsSelection && <span style={{ color: theme.tracing }}>Selection inside</span>}
      </span>}
    </button>
    {item.state === "completed" && <span aria-hidden="true" style={{ position: "absolute", top: -9, right: -9, width: 26, height: 26, borderRadius: "50%", background: theme.success, color: "white", textAlign: "center", fontSize: 19 }}>✓</span>}
    {item.state === "failed" && <span aria-hidden="true" style={{ position: "absolute", top: -9, right: -9, width: 26, height: 26, borderRadius: "50%", background: theme.error, color: "white", textAlign: "center", fontSize: 20 }}>×</span>}
    <Handle type="source" position={d.direction === "LR" ? Position.Right : Position.Bottom} isConnectable={false} />
    <DependencyHandles ports={d.recordedPorts} />
    <CauseBadge item={item} />
  </div>;
}

export const diagramNodeTypes = { flowDiagramItem: DiagramItemNode, flowDiagramGroup: DiagramGroupNode };
