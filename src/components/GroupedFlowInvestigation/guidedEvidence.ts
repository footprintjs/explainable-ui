import type { GroupedFlowDiagramModel } from "../GroupedFlowDiagram/types";
import type { VisualInvestigationResult } from "../InvestigationPanel/visualTypes";
import { supportsRecordedRoot } from "../InvestigationPanel/coverage";
import type { GroupedFlowInvestigationProps } from "./types";
import { admitAttention } from "../InvestigationPanel/admission";

/** Only decorate the exact ordered path admitted by the visual reader.
 * A workflow branch, a list of visited nodes or a collapsed group cannot fill a gap. */
export function guideFor(model: GroupedFlowDiagramModel, result?: VisualInvestigationResult, attention?: unknown) {
  const known = new Map(model.definition.nodes.map(node => [node.id, node]));
  const available = (id: string) => {
    for (let node = known.get(id); node; node = node.parentId ? known.get(node.parentId) : undefined) {
      if (model.nodeStates?.[node.id] === "not-run") return false;
      if (!node.parentId) return true;
    }
    return false;
  };
  const failures = model.definition.nodes.filter(n =>
    n.kind !== "group" && model.nodeStates?.[n.id] === "failed" && available(n.id));
  // Error marks can point to a useful starting item without asserting its outcome.
  const errors = admitAttention(attention)?.nodes.filter(n =>
    n.attention.some(mark => mark.kind === "error" && mark.reason === "ERROR_RECORDED")) ?? [];
  const candidates = new Set([...failures.map(n => n.id), ...errors.map(n => n.nodeId)]);
  const id = candidates.size === 1 ? [...candidates][0] : undefined;
  const issue = id && available(id) && known.get(id)?.kind !== "group" ? known.get(id) : undefined;
  if (!result || !supportsRecordedRoot(result) || !result.path.length ||
    result.path[0] !== result.nodeId || result.path[result.path.length - 1] !== result.rootCause ||
    !result.path.every(available)) return { issue, available };
  const path = result.path.map(id => known.get(id)!);
  return { issue, available, path, root: path[path.length - 1] };
}

/** Do not evaluate arbitrary getters or render a note from a different recording. */
export function readCauseNote(note: GroupedFlowInvestigationProps["causeNote"], binding: object, nodeId: string, root: string) {
  if (!note) return;
  try {
    const value = (key: string): unknown => Object.getOwnPropertyDescriptor(note, key)?.value;
    if (value("binding") !== binding || value("nodeId") !== nodeId || value("rootCause") !== root) return;
    const text = value("text"), nextStep = value("nextStep");
    if (typeof text !== "string" || text.length > 320 || !text.trim()) return;
    if (nextStep !== undefined && (typeof nextStep !== "string" || nextStep.length > 320 || !nextStep.trim())) return;
    return { text, nextStep };
  } catch {
    return;
  }
}
