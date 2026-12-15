/** @vitest-environment jsdom */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { GroupedFlowInvestigation } from "./GroupedFlowInvestigation";
import { readCauseNote } from "./guidedEvidence";
import { createRecordedInvestigationExample } from "../../../examples/grouped-investigation/recorded";

vi.mock("@xyflow/react", async original => ({ ...await original<typeof import("@xyflow/react")>(),
  ReactFlow: ({ nodes, edges, nodeTypes, children }: any) => <div data-testid="model"
    data-hops={JSON.stringify(edges.filter((e: any) => e.data?.hop !== undefined).map((e: any) => e.data.hop))}>
    {nodes.map((n: any) => { const Card = nodeTypes[n.type]; return <Card {...n} key={n.id} />; })}
    {children}</div>, Handle: () => null, Background: () => null, Controls: () => null,
}));
vi.mock("../FlowchartView/_internal/useChartAutoRefit", () => ({ ChartAutoRefit: () => null }));

const inspect = () => fireEvent.click(screen.getByRole("button", { name: "Show me why" }));
function sample(kind: "complete" | "missing" | "ambiguous" = "complete") {
  const { definition, observation, ids, port, queries } = createRecordedInvestigationExample(kind);
  const causeNote = { binding: port.binding, nodeId: ids.failure, rootCause: ids.shipping, text: "Zero delivery options.", nextStep: "Check the address." };
  return { queries, ids, settings: { definition, observation, port, causeNote, guided: true } };
}
it("follows the admitted path, never the other input, then asks for impact from that source", async () => {
  const { settings, queries, ids } = sample();
  render(<GroupedFlowInvestigation {...settings} />);
  expect(queries).toHaveLength(0);
  inspect();
  await screen.findByText("Zero delivery options.");
  expect(screen.getByRole("status", { name: "Cause summary" })).toBe(document.activeElement);
  expect(screen.getByTestId("model").dataset.hops).toBe("[0,1]");
  expect(screen.getByText("Supported cause")).toBeTruthy();
  expect(screen.queryByText("Cause inside")).toBeNull();
  fireEvent.click(screen.getByText("Replay the trail"));
  expect(screen.getByRole("list", { name: /Recorded steps from/ }).textContent).not.toMatch(/Service area/);
  expect(queries).toEqual([ids.failure]);
  fireEvent.click(screen.getByText("What did Shipping rates affect?"));
  await screen.findByText("2 linked steps in this record.");
  expect(queries).toEqual([ids.failure, ids.shipping]);
  expect(screen.queryByText("Zero delivery options.")).toBeNull();
  expect(screen.getByTestId("model").dataset.hops).toBe("[]");
  fireEvent.click(screen.getByText("Why it happened"));
  await screen.findByText("Recorded source · Shipping rates");
  expect(queries).toHaveLength(2);
});
it.each(["missing", "ambiguous"] as const)("keeps %s evidence separate from confirmed causes", async kind => {
  const { settings } = sample(kind);
  render(<GroupedFlowInvestigation {...settings} />);
  inspect();
  await screen.findByText(kind === "missing" ? "The reason is still unknown" : "Several possible reasons");
  expect(screen.queryByText("Zero delivery options.")).toBeNull();
  expect(screen.queryByText("Replay the trail")).toBeNull();
  expect(screen.getByTestId("model").dataset.hops).toBe("[]");
});
it("withholds a note for a crossed recording, selection or root, or invalid text without reading a getter", () => {
  const { settings: { causeNote: note } } = sample();
  const getter = vi.fn(() => "wrong");
  for (const input of [{ ...note, binding: {} }, { ...note, nodeId: "else" }, { ...note, rootCause: "else" },
    { ...note, text: " ".repeat(321) }, { ...note, nextStep: "x".repeat(321) },
    Object.defineProperty({ ...note }, "text", { get: getter })]) {
    expect(readCauseNote(input, note.binding, note.nodeId, note.rootCause)).toBeUndefined();
  }
  expect(getter).not.toHaveBeenCalled();
});
it("offers an error mark inside a collapsed group without changing the unknown outcome", async () => {
  const { settings, ids, queries } = sample();
  const definition = { ...settings.definition, nodes: settings.definition.nodes.map(n => n.id === ids.failure ? { ...n, parentId: "delivery-group" } : n) };
  render(<GroupedFlowInvestigation {...settings} definition={definition} direction="TB" observation={undefined} />);
  inspect();
  await screen.findByText("Zero delivery options.");
  expect(queries).toEqual([ids.failure]);
  expect(screen.getByText("Recorded source · Shipping rates")).toBeTruthy();
  expect(screen.getByRole("button", { name: /Select No shipping option/ }).parentElement?.dataset.state).toBe("unknown");
});
it("suppresses an unlinked legacy root and keeps unavailable steps unqueryable", async () => {
  const { settings, queries } = sample();
  const port = { ...settings.port, explain: async (...args: Parameters<typeof settings.port.explain>) =>
    ({ ...await settings.port.explain(...args), backward: undefined }) };
  render(<GroupedFlowInvestigation {...settings} port={port} />);
  inspect();
  await screen.findByText("The reason is still unknown");
  expect(screen.queryByText("Supported cause")).toBeNull();
  expect(screen.queryByText("Supported root cause")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Select Label" }));
  expect(screen.queryByText("Show me why")).toBeNull();
  expect(screen.getByText("Investigate selected item").hasAttribute("disabled")).toBe(true);
  expect(queries).toHaveLength(1);
});
it("discards a pending answer on a recording change with identical node IDs", async () => {
  const a = sample(), b = sample("missing");
  let finish!: () => void;
  const paused = new Promise<void>(resolve => { finish = resolve; });
  const first = { ...a.settings.port, explain: vi.fn(async (...args: Parameters<typeof a.settings.port.explain>) => {
    await paused;
    return a.settings.port.explain(...args);
  }) };
  const view = render(<GroupedFlowInvestigation {...a.settings} port={first} />);
  inspect();
  await waitFor(() => expect(first.explain).toHaveBeenCalledTimes(1));
  view.rerender(<GroupedFlowInvestigation {...b.settings} />);
  finish();
  inspect();
  await screen.findByText("The reason is still unknown");
  expect(screen.queryByText("Zero delivery options.")).toBeNull();
});

it("accepts a component wrapper without static capability flags", () => {
  const Wrapped: typeof GroupedFlowInvestigation = props => <GroupedFlowInvestigation {...props} />;
  const element = Wrapped(sample().settings);
  expect(element.props.guided).toBe(true);
  render(element);
  expect(GroupedFlowInvestigation.supportsServiceEntry).toBe(true);
  expect(screen.getByText("Show me why")).toBeTruthy();
});

it.each(["unavailable", "timeout", "empty", "rejected", "crossed"] as const)(
  "keeps the impact answer separate from the cause when a lookup is %s", async kind => {
    const { settings, ids } = sample();
    const port: typeof settings.port = { ...settings.port, explain: async (id, context) => {
      if (id !== ids.shipping) return settings.port.explain(id, context);
      if (kind === "rejected") throw new Error("Read failed");
      if (kind === "crossed") return settings.port.explain(ids.failure, context);
      const result = await settings.port.explain(id, context);
      return { ...result, impact: { nodes: [], edges: [], confidence: kind === "empty" ? "complete" : "incomplete",
        gaps: kind === "empty" ? [] : [{ code: kind, evidence: [] }] } };
    } };
    render(<GroupedFlowInvestigation {...settings} port={port} />);
    inspect();
    fireEvent.click(await screen.findByText("What did Shipping rates affect?"));
    await screen.findByText(kind === "empty" ? "No further step is recorded here." : "The effects are still unknown.");
    expect(screen.queryByText("The reason is still unknown")).toBeNull();
    if (kind !== "empty") expect(screen.queryByText(/No further step is recorded/)).toBeNull();
    fireEvent.click(screen.getByText("Back to No shipping option"));
    await screen.findByText("Zero delivery options.");
  }
);
