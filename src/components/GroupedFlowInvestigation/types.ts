import type { CSSProperties } from "react";
import type { InvestigationPanelProps, InvestigationPort } from "../InvestigationPanel/types";
import type { FlowDiagramDefinition, FlowDiagramObservation } from "../GroupedFlowDiagram/types";

/** The diagram and bound port use the same exact item IDs; labels never resolve identity. */
export interface GroupedFlowInvestigationProps {
  /** Offer a plain-language entry into the existing, user-initiated investigation. */
  readonly guided?: boolean;
  /** Optional host label and identity for a single failed service wait. */
  readonly serviceEntry?: import("./serviceWalk/model").ServiceEntry;
  /** Host-approved copy for one exact recording, selection and supported cause. Never a query input. */
  readonly causeNote?: {
    readonly binding: object;
    readonly nodeId: string;
    readonly rootCause: string;
    readonly text: string;
    readonly nextStep?: string;
  };
  /** Uses the same bounded display names as the standalone investigation panel. */
  readonly markLabels?: InvestigationPanelProps["markLabels"];
  readonly definition: FlowDiagramDefinition;
  readonly observation?: FlowDiagramObservation;
  readonly port?: InvestigationPort | null;
  /** Presentation only: grouped investigation already admits recorded relationships. */
  readonly coverageMode?: InvestigationPanelProps["coverageMode"];
  readonly direction?: "LR" | "TB";
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly "aria-label"?: string;
}
