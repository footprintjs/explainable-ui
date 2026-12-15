import { useId, useRef, useState } from "react";
import { useIsomorphicLayoutEffect } from "../../../_internal/useIsomorphicLayoutEffect";
import { theme } from "../../../theme";
import type { ServiceEntry, ServiceTimes } from "./model";
import { styles } from "./styles";

const glyphs = {
  check: <><rect x="3" y="4" width="18" height="13" rx="3" /><path d="M8 21h8m-4-4v4M7 11h2l2-4 2 7 2-4h2" /></>,
  clock: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2M10 2h4m3 5 2-2" /></>,
  choice: <><path d="M11 2.7q1-1 2 0l8.3 8.3q1 1 0 2L13 21.3q-1 1-2 0L2.7 13q-1-1 0-2z"/><path d="M10 9.6a2 2 0 1 1 3 1.7c-.9.6-1 1-1 1.7m0 2.6v.1"/></>,
  stop: <><path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z" /><path d="M12 7v6m0 3.5v.2" /></>,
  timeout: <><path d="M10 3a9 9 0 1 1-4 15M3 8h3m-4 5h4M12 7v5l3 2" /></>,
  retry: <path d="M3 11a9 9 0 1 1 2.5 7M3 5v6h6" />,
  reply: <><path d="M3 8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H9l-5 3v-5a4 4 0 0 1-1-3z"/><path d="m8 12 3 3 5-6"/></>,
  back: <path d="M8 4 2 10l6 6M2 10h12a6 6 0 0 1 6 6v3"/>,
};
type Step = Exclude<keyof typeof glyphs, "back">;
function Icon({ name }: { name: keyof typeof glyphs }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" width="24" height="24">{glyphs[name]}</svg>;
}

const palette = { color: theme.textPrimary, backgroundColor: theme.bgElevated, fontFamily: theme.fontSans };
export function ServiceStart({ entry, loading, start }: { entry: ServiceEntry; loading: boolean; start: () => void }) {
  const qualifier = useId();
  return <div className="fp-sw" style={palette}>
    <style>{styles}</style>
    <button type="button" className="fp-sw-start" aria-label={entry.action + " · " + entry.label}
      aria-describedby={qualifier} aria-busy={loading} disabled={loading} onClick={start}>
      <span className="fp-sw-badge"><Icon name="stop" /></span>
      <span><small id={qualifier}>{entry.simulation}</small><strong>{entry.label}</strong></span>
      <span className="fp-sw-action"><Icon name="back"/>{loading ? "…" : entry.action}</span>
    </button>
  </div>;
}

function Edge({ back, active, later }: { back: boolean; active: boolean; later: boolean }) {
  return <div aria-hidden="true" className={"fp-sw-edge" + (back ? " fp-sw-back" : "")}
    data-walk={active ? back ? "cause" : "followup" : undefined} style={{ animationDelay: later ? ".52s" : "0s" }}>
    <i/><b/>
  </div>;
}

const seconds = (ms: number) => String(ms / 1000) + " s";

export function ServiceGraph({ entry, times }: { entry: ServiceEntry; times: ServiceTimes }) {
  const [selected, setSelected] = useState<Step>("stop");
  const [revision, setRevision] = useState(0);
  const scope = useId();
  const region = useRef<HTMLElement>(null);
  useIsomorphicLayoutEffect(() => { region.current?.focus({ preventScroll: true }); }, []);
  const follow = selected === "timeout" || selected === "reply" || selected === "retry";
  const notes: Record<Step, string> = {
    check: "One check, two attempts. Replay only.",
    clock: "The wait limit was " + seconds(times.waitMs) + ".",
    choice: "No reply had arrived when the wait ended.",
    stop: "The wait ended before the retry succeeded.",
    timeout: "The first attempt timed out. The delay’s cause is unknown.",
    retry: "The retry succeeded after the wait ended.",
    reply: "The service replied. We don’t know if the customer saw it.",
  };
  const node = (id: Step, label: string, value: string) =>
    <button type="button" className="fp-sw-node" data-step={id} aria-pressed={selected === id}
      style={{ gridArea: id }} aria-label={label} aria-describedby={scope + id} onClick={() => setSelected(id)}>
      <Icon name={id}/><strong>{label}</strong><span id={scope + id}>{value}</span>
    </button>;
  // The shared fork shows membership only. Each path has its own direction and links.
  return <section className="fp-sw" ref={region} tabIndex={-1} aria-label="Service investigation" style={palette}>
    <style>{styles}</style>
    <div className="fp-sw-bar">
      <span><small>{entry.simulation}</small><strong>{follow ? "What followed" : "Why it stopped"}</strong></span>
      <button type="button" className="fp-sw-action" aria-label="Replay backtrack" onClick={() => {
        setSelected("stop"); setRevision(v => v + 1);
      }}><Icon name="retry"/>Replay</button>
    </div>
    <div className="fp-sw-plot">
      {node("check", entry.service ?? "Service check", "2 attempts")}
      <div className="fp-sw-fork" aria-hidden="true"><i/><b/></div>
      {node("clock", "Wait limit", seconds(times.waitMs))}
      <Edge key={"left" + revision} active={!follow} back later/>
      {node("choice", "In time?", "No")}
      <Edge key={"right" + revision} active={!follow} back later={false}/>
      {node("stop", entry.label, seconds(times.stoppedMs))}
      {node("timeout", "Timed out", seconds(times.timeoutMs))}
      <Edge back={false} active={follow} later={false}/>
      {node("retry", "Retried", seconds(times.retryMs))}
      <Edge back={false} active={follow} later/>
      {node("reply", "Late reply", seconds(times.replyMs))}
    </div>
    <div role="status" className="fp-sw-note"><Icon name={selected}/><span>{notes[selected]}</span></div>
  </section>;
}
