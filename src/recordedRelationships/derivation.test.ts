import { expect, it } from "vitest";
import { admitVisualExplanation } from "../components/InvestigationPanel/admission";
import { projectGroupedFlowDiagram } from "../components/GroupedFlowDiagram/layout";
import { projectRecordedRelationships } from "../components/GroupedFlowDiagram/relationships";
import { recordedAttributionCaption, recordedAttributionLabel } from "./attribution";

const attribution = "recorded-derivation";
const nodes = ["output", "rule"];
const model = projectGroupedFlowDiagram({ nodes: nodes.map(id => ({ id, label: id })), edges: [] }).model!;

function read(kind: "data" | "control") {
  const link = { kind, attribution, evidence: ["commit:2", "trace:0"] };
  const edge = { from: "output", to: "rule", ...link };
  const summary = { confidence: "complete", gaps: [] };
  const finding = {
    nodeId: "output", attention: [], rootCause: "rule", path: nodes, alternatives: [], ...summary,
    backward: { nodes, edges: [edge], ...summary }, impact: { nodes: [], edges: [], ...summary },
  };
  return {
    admitted: admitVisualExplanation(finding, "output"),
    projected: projectRecordedRelationships([{ id: "derive", source: "output", target: "rule", ...link }], model),
  };
}

it("shows the recorded data computation separately from retained values", () => {
  const { admitted, projected } = read("data");
  expect(admitted?.backward?.edges[0]).toMatchObject({ attribution, evidence: ["commit:2", "trace:0"] });
  expect(projected?.[0].relationship.attribution).toBe(attribution);
  expect(recordedAttributionCaption(attribution, "data")).toBe("Derived");
  expect(recordedAttributionLabel(attribution)).toBe("Recorded computation");
});

it("refuses a computation presented as control flow at both boundaries", () => {
  expect(read("control")).toStrictEqual({ admitted: undefined, projected: undefined });
});
