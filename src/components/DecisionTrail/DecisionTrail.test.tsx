/** @vitest-environment jsdom */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DecisionTrail, type DecisionTrailModel } from "./index";

const node = (title: string) => ({ title, icon: null, detail: "Fact", heading: title + " detail", note: title + " explanation" });
const model: DecisionTrailModel = {
  title: "Processing", subtitle: "Saved", whyLabel: "Why", afterLabel: "Then", traceLabel: "Trace",
  replayLabel: "Replay", groupLabel: "Also recorded", alternateLabel: "Yes", alternateTitle: "Allowed",
  alternateDetail: "Not taken", takenLabel: "No", observations: [node("One"), node("Two")],
  source: node("Limit"), decision: node("Allowed?"), outcome: node("Paused"),
  following: [node("Retry"), node("Reply"), node("Review")],
};
const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const note = () => screen.getByRole("status").textContent;
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("walks back from the result through the decision and keeps observations separate", () => {
  vi.useFakeTimers();
  render(<DecisionTrail model={model} recordKey={1} />);
  click(/^Paused/);
  expect(note()).toContain("Paused explanation");
  act(() => vi.advanceTimersByTime(650));
  expect(note()).toContain("Allowed? explanation");
  act(() => vi.advanceTimersByTime(900));
  expect(note()).toContain("Limit explanation");
  click(/^Two/);
  expect(note()).toContain("Two explanation");
  expect(screen.queryByText("Reply")).toBeNull();
});

it("cancels replay on a view change, updates the selected fact and resets for another record", () => {
  vi.useFakeTimers();
  const view = render(<DecisionTrail model={model} recordKey={1} />);
  click(/^Trace/);
  expect(vi.getTimerCount()).toBe(2);
  click(/^Then/);
  // A subsequent node click also cancels timers. Check the view change on its own.
  expect(vi.getTimerCount()).toBe(0);
  click(/^Review/);
  act(() => vi.runAllTimers());
  expect(note()).toContain("Review explanation");
  view.rerender(<DecisionTrail model={{...model, following: [...model.following.slice(0,2), node("Checked")]}} recordKey={1} />);
  expect(note()).toContain("Checked explanation");
  view.rerender(<DecisionTrail model={{...model, observations: []}} recordKey={2} />);
  expect(note()).toContain("Limit explanation");
  expect(screen.queryByText("Also recorded")).toBeNull();
  expect(screen.queryByText("Checked")).toBeNull();
});

it("resets a pending replay when a numeric key changes to the same text", () => {
  vi.useFakeTimers();
  const view = render(<DecisionTrail model={model} recordKey={1} />);
  click(/^Trace/);
  expect(note()).toContain("Paused explanation");
  expect(vi.getTimerCount()).toBe(2);

  const next = { ...model, source: node("New limit") };
  view.rerender(<DecisionTrail model={next} recordKey="1" />);
  expect(note()).toContain("New limit explanation");
  expect(vi.getTimerCount()).toBe(0);
  act(() => vi.advanceTimersByTime(650));
  expect(note()).toContain("New limit explanation");
  expect(screen.getByRole("button", { name: "Trace" })).toBeTruthy();
});

it("respects reduced motion and cancels outstanding playback when a fact is selected", () => {
  vi.useFakeTimers();
  render(<DecisionTrail model={model} recordKey={1} />);
  click(/^Paused/);
  click(/^One/);
  act(() => vi.runAllTimers());
  expect(note()).toContain("One explanation");
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  click(/^Paused/);
  expect(note()).toContain("Limit explanation");
  expect(vi.getTimerCount()).toBe(0);
});
