/** @vitest-environment jsdom */
import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { GroupedFlowInvestigation } from "./GroupedFlowInvestigation";
import { createRecordedInvestigationExample } from "../../../examples/grouped-investigation/recorded";

vi.mock("@xyflow/react", async original => ({ ...await original<typeof import("@xyflow/react")>(),
  ReactFlow: () => <div /> }));
const graph = { version: 1, waitMs: 750, stoppedMs: 752, timeoutMs: 903, retryMs: 1053, replyMs: 1900,
  links: ["deadline-selected", "stopped-on-deadline", "retry-of", "reply-to-retry"] };
function fixture(edits = {}) {
  const { ids, definition, observation, port, queries } = createRecordedInvestigationExample("missing");
  const serviceEntry = { binding: port.binding, nodeId: ids.failure, label: "Request paused",
    reference: "evidence-1", simulation: "Offline simulation", action: "Trace back" };
  const response = { version: 1, selection: ids.failure, bindingId: serviceEntry.reference, evidenceRef: "evidence-2", graph, ...edits };
  const options = { definition, observation, guided: true, serviceEntry, port: { ...port,
    explain: async (...args: Parameters<typeof port.explain>) => ({ ...await port.explain(...args), serviceWalk: response }) } };
  return { options, queries, ids };
}
const clickError = () => fireEvent.click(screen.getByRole("button", { name: "Trace back · Request paused" }));
it("backtracks from the selected error, separates the retry and replays without reading again", async () => {
  const { options, queries, ids } = fixture();
  render(<GroupedFlowInvestigation {...options} />);
  expect(queries).toEqual([]);
  clickError();
  const panel = await screen.findByRole("region", { name: "Service investigation" });
  const view = within(panel);
  expect(panel.querySelectorAll('[data-walk="cause"]')).toHaveLength(2);
  expect(panel.querySelectorAll('[data-walk="followup"]')).toHaveLength(0);
  expect(view.getByText("0.75 s")).toBeTruthy();
  fireEvent.click(view.getByRole("button", { name: "Retried" }));
  expect(panel.querySelectorAll('[data-walk="cause"]')).toHaveLength(0);
  expect(panel.querySelectorAll('[data-walk="followup"]')).toHaveLength(2);
  fireEvent.click(view.getByRole("button", { name: "Replay backtrack" }));
  expect(panel.querySelectorAll('[data-walk="cause"]')).toHaveLength(2);
  expect(queries).toEqual([ids.failure]);
});
it.each([{selection:"another"},{bindingId:"another"},{evidenceRef:""},{graph:{...graph,replyMs:700}},
  {graph:{...graph,waitMs:1000}},{graph:{...graph,links:graph.links.slice(1)}},
  {graph:{...graph,links:[...graph.links].reverse()}},{graph:{...graph,approved:true}}])(
  "keeps the native investigation available when service evidence is invalid %#", async edits => {
    render(<GroupedFlowInvestigation {...fixture(edits).options} />);
    clickError();
    await screen.findByText("The reason is still unknown");
    expect(screen.queryByRole("region", { name: "Service investigation" })).toBeNull();
  });
it("drops the active explanation when the host switches runs", async () => {
  const view = render(<GroupedFlowInvestigation {...fixture().options} />);
  clickError(); await screen.findByRole("region", { name: "Service investigation" });
  const fresh = fixture();
  view.rerender(<GroupedFlowInvestigation {...fresh.options} />);
  expect(screen.queryByRole("region", { name: "Service investigation" })).toBeNull();
  expect(fresh.queries).toEqual([]);
});

it("names the offline context and exposes the decision and times to assistive technology", async () => {
  render(<GroupedFlowInvestigation {...fixture().options} />);
  fireEvent.click(screen.getByRole("button", { name: "Trace back · Request paused", description: "Offline simulation" }));
  const panel = await screen.findByRole("region", { name: "Service investigation" });
  expect(within(panel).getByRole("button", { name: "In time?", description: "No" })).toBeTruthy();
  expect(within(panel).getByRole("button", { name: "Retried", description: "1.053 s" })).toBeTruthy();
});

it("never calls an optional graph getter or discards the admitted explanation", async () => {
  const getter = vi.fn(() => 750);
  const unsafe = Object.defineProperty({ ...graph }, "waitMs", { get: getter });
  render(<GroupedFlowInvestigation {...fixture({ graph: unsafe }).options} />);
  clickError();
  await screen.findByText("The reason is still unknown");
  expect(getter).not.toHaveBeenCalled();
});
