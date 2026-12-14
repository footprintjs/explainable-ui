import { admitVisualExplanation } from "../../InvestigationPanel/admission";
import type { VisualInvestigationResult } from "../../InvestigationPanel/visualTypes";

export interface ServiceEntry {
  readonly binding: object;
  readonly nodeId: string;
  readonly reference: string;
  readonly label: string;
  readonly action: string;
  readonly simulation: string;
  readonly service?: string;
}

const links = ["deadline-selected", "stopped-on-deadline", "retry-of", "reply-to-retry"] as const;
const times = ["waitMs", "stoppedMs", "timeoutMs", "retryMs", "replyMs"] as const;
export type ServiceTimes = Readonly<Record<(typeof times)[number], number>>;
type ServiceProjection = ServiceTimes & { readonly bindingId: string };
type Explanation = VisualInvestigationResult & { readonly serviceWalk?: ServiceProjection };

function own(value: unknown, key: string): unknown {
  if (value && typeof value === "object") {
    const prop = Object.getOwnPropertyDescriptor(value, key);
    if (prop?.enumerable && "value" in prop) return prop.value;
  }
}
function exact(value: unknown, count: number) {
  return !!value && typeof value === "object" && !Array.isArray(value) &&
    [Object.prototype, null].includes(Object.getPrototypeOf(value)) && Reflect.ownKeys(value).length === count;
}
function text(value: unknown, length = 128): value is string {
  return typeof value === "string" && value.length <= length && value.trim().length > 0;
}

export function readServiceEntry(raw: unknown, owner: object, issue?: string): ServiceEntry | undefined {
  try {
    if (!issue || own(raw, "binding") !== owner || own(raw, "nodeId") !== issue) return;
    const reference = own(raw, "reference"), label = own(raw, "label"), action = own(raw, "action");
    const simulation = own(raw, "simulation"), service = own(raw, "service");
    if (text(reference, 2048) && text(label) && text(action) && text(simulation)) {
      return { binding: owner, nodeId: issue, reference, label, action, simulation, ...(text(service, 48) && service !== label ? { service } : {}) };
    }
  } catch { /* Optional presentation cannot invalidate the host diagram. */ }
}

/** The host verifies the saved receipt. The view accepts exactly the v1 links,
 * never infers a link from timing and never upgrades native cause coverage. */
function project(raw: unknown, requested: string): ServiceProjection | undefined {
  const walk = own(raw, "serviceWalk");
  if (!exact(walk, 5) || own(walk, "version") !== 1 || own(walk, "selection") !== requested) return;
  const bindingId = own(walk, "bindingId"), evidence = own(walk, "evidenceRef");
  if (!text(bindingId, 2048) || !text(evidence, 2048) || evidence === bindingId) return;
  const graph = own(walk, "graph");
  if (!exact(graph, 7) || own(graph, "version") !== 1) return;
  const edges = own(graph, "links");
  if (!Array.isArray(edges) || Object.getOwnPropertyDescriptor(edges, "length")?.value !== links.length ||
    Reflect.ownKeys(edges).length !== links.length + 1 || links.some((key, i) => own(edges, String(i)) !== key)) return;
  const values = times.map(key => own(graph, key));
  if (!values.every((v): v is number => typeof v === "number" && Number.isSafeInteger(v))) return;
  const [waitMs, stoppedMs, timeoutMs, retryMs, replyMs] = values;
  if (waitMs > 0 && waitMs <= stoppedMs && stoppedMs <= timeoutMs && timeoutMs <= retryMs && retryMs < replyMs) {
    return { bindingId, waitMs, stoppedMs, timeoutMs, retryMs, replyMs };
  }
}

export function admitGroupedExplanation(raw: unknown, requested: string): Explanation | undefined {
  const result = admitVisualExplanation(raw, requested);
  if (!result) return;
  try {
    const serviceWalk = project(raw, requested);
    if (serviceWalk) return { ...result, serviceWalk };
  } catch { /* Keep the independently admitted result. */ }
  return result;
}
