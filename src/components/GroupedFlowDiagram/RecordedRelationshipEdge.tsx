import { BaseEdge, EdgeLabelRenderer, type EdgeProps } from "@xyflow/react";
import { theme } from "../../theme";
import { recordedRoutePath, type RecordedRoute } from "./recordedRouting";
import { useContext, useState } from "react";
import { RecordedFocusContext } from "./presentation";
import { recordedAttributionCaption } from "../../recordedRelationships/attribution";

/** Parallel relationships retain separate labels and curves without influencing the structural layout. */
export function RecordedRelationshipEdge(props: EdgeProps) {
  const { focused, replay, trail, guided } = useContext(RecordedFocusContext), [hovered, setHovered] = useState(false);
  const data = props.data as { hop?: number; route?: RecordedRoute; relationship?: { direction?: "backward" | "forward"; attribution: string; kind: string } } | undefined;
  const relationship = data?.relationship;
  const route = data?.route;
  // The owner reports undrawn relationships rather than substituting an unsafe curve.
  if (!route) return null;
  const caption = recordedAttributionCaption(relationship?.attribution, relationship?.kind);
  const fullLabel = typeof props.label === "string" ? props.label : "Recorded dependency";
  const path = recordedRoutePath(route, { x: props.sourceX, y: props.sourceY }, { x: props.targetX, y: props.targetY });
  const { x, y } = route.label;
  const showCaption = !focused || caption !== "Data" || hovered || props.selected;
  return <>
    <g onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} data-recorded-connection={props.id}>
      <title>{fullLabel}</title><BaseEdge id={props.id} path={path} markerEnd={props.markerEnd} style={props.style} />
      {guided && trail && data?.hop !== undefined && <g key={replay}>
        <path aria-hidden="true" pointerEvents="none"
        className="fp-guided-hop" d={path} pathLength={100} strokeLinecap="round" strokeWidth={8} fill="none"
        stroke={theme.tracing} strokeDasharray="8 92" opacity={0}
        style={{ animationDelay: `${data.hop * Math.min(480, 2800 / trail.size)}ms` }} />
        <g className="fp-guided-prints" pointerEvents="none" aria-hidden="true" fill={theme.tracing} opacity={0}
          style={{ offsetPath: `path('${path}')`, offsetAnchor: "0px 0px", animationDelay: `${data.hop * Math.min(480, 2800 / trail.size)}ms` }}>
          {[1, -1].map(sign => <g key={sign} transform={`translate(${sign * 7} ${sign * 6}) scale(1 ${sign})`}>
            <ellipse cx="0" cy="0" rx="5" ry="3.2" /><circle cx="-7" cy="0" r="2.1" />
            <circle cx="6" cy="-1" r="1.5" /><circle cx="5" cy="2" r="1" />
          </g>)}
        </g>
      </g>}
    </g>
    <EdgeLabelRenderer><span className="nodrag nopan" title={fullLabel} aria-label={fullLabel} data-relationship-id={props.id} data-caption-visible={showCaption}
      style={{ position: "absolute", transform: `translate(-50%, -50%) translate(${x}px,${y}px)`, fontFamily: theme.fontSans,
        fontSize: 11, width: route.label.width, height: route.label.height, boxSizing: "border-box", textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", borderRadius: 4,
        padding: "2px 5px", opacity: showCaption ? 1 : 0, border: `1px solid ${guided ? props.style?.stroke : relationship?.direction === "backward" ? theme.error : relationship?.direction === "forward" ? theme.tracing : theme.textSecondary}`, color: theme.textPrimary, background: theme.bgElevated, pointerEvents: "none" }}>{caption}</span></EdgeLabelRenderer>
  </>;
}
export const recordedRelationshipEdgeTypes = { recordedRelationship: RecordedRelationshipEdge };
