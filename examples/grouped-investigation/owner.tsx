import { useMemo, useState, useEffect } from "react";
import { FootprintTheme, warmLight, type ThemeTokens } from "../../src/theme";
import { GroupedFlowInvestigation } from "../../src/components/GroupedFlowInvestigation";
import { createRecordedInvestigationExample, type ExampleRecording } from "./recorded";

const shop: ThemeTokens = { ...warmLight, colors: { ...warmLight.colors,
  primary: "#665197", accent: "#a64a22", warning: "#bb6810", success: "#078478", error: "#c94039",
  nodeVisited: "#078478", nodeMain: "#7259b2", tracing: "#008578", bg: "#fcf8ef", bgPrimary: "#fcf8ef",
  bgElevated: "#fffefa", bgSecondary: "#f6f1e8", border: "#dad5c9", textPrimary: "#272538",
  textSecondary: "#57586b", textMuted: "#726d78" } };

export function OwnerExample() {
  const [recording, setRecording] = useState<ExampleRecording>("complete");
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const screen = window.matchMedia("(max-width: 680px)");
    const update = () => setNarrow(screen.matches);
    update();
    screen.addEventListener("change", update);
    return () => screen.removeEventListener("change", update);
  }, []);
  const sample = useMemo(() => createRecordedInvestigationExample(recording), [recording]);
  // The saved zero count supports this sentence. No carrier outage, address error
  // or customer notification is inferred from that count.
  const causeNote = recording === "complete" ? { binding: sample.port.binding, nodeId: sample.ids.failure,
    rootCause: sample.ids.shipping, text: "The store found no delivery options for this order.",
    nextStep: "Check the delivery address or try another carrier." } : undefined;
  return <FootprintTheme tokens={shop}>
    <style>{`
      * { box-sizing: border-box } body { margin: 0; background: #faf7f1; font-family: system-ui,sans-serif }
      .shop { max-width: 1340px; margin: auto; padding: clamp(12px,3vw,38px); color: #272538 }
      .shop header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px }
      .shop h1 { font-size:clamp(24px,3.4vw,36px); letter-spacing:-.04em; margin:3px 0 0 }
      .shop small { color:#126a61; font-weight:700; letter-spacing:.08em; text-transform: uppercase; font-size:11px }
      .shop select { display:block; border:1px solid #dad5c9; padding:10px; border-radius:9px; background:white; font:inherit; color:#272538; margin-top:4px }
      .shop label, .shop footer { color:#57586b; font-size:13px }
      .shop footer { padding:22px 0 }
      .shop button:focus-visible, .shop select:focus-visible { outline:3px solid #086e68; outline-offset:2px }
      .shop .react-flow { background: radial-gradient(ellipse at 5% 0%,#ffdec590,transparent 64%), radial-gradient(ellipse at 98% 95%,#d6ebd990,transparent 55%) }
    `}</style>
    <main className="shop">
      <header>
        <div><small>Order history · Offline example</small><h1>Why did checkout stop?</h1></div>
        <label>Saved example
          <select value={recording} onChange={event => setRecording(event.target.value as ExampleRecording)}>
            <option value="complete">No shipping option</option>
            <option value="missing">Missing evidence</option>
            <option value="ambiguous">Two possible reasons</option>
          </select>
        </label>
      </header>
      <GroupedFlowInvestigation guided coverageMode="directional" causeNote={causeNote}
        definition={sample.definition} observation={sample.observation} port={sample.port}
        direction={narrow ? "TB" : "LR"} />
      <footer>These examples use synthetic saved orders. Nothing here changes an order or contacts a carrier.</footer>
    </main>
  </FootprintTheme>;
}
