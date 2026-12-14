/** All palette inputs inherit from the same theme as the surrounding viewer. */
export const styles = `
.fp-decision-trail {
  --dt-bg:var(--fp-bg,Canvas); --dt-ink:var(--fp-text-primary,CanvasText);
  --dt-muted:var(--fp-text-secondary,GrayText); --dt-action:var(--fp-tracing,LinkText);
  --dt-red:var(--fp-color-error,MarkText); --dt-gold:var(--fp-color-warning,Highlight);
  --dt-context:var(--fp-color-primary,LinkText);
  --dt-line:var(--fp-border,color-mix(in srgb,var(--dt-ink) 22%,transparent));
  --dt-accent:var(--dt-gold);
  container: decision-trail / inline-size; overflow-wrap:anywhere; color:var(--dt-ink);
  background:var(--dt-bg); border:1px solid var(--dt-line); border-radius:var(--fp-radius-panel,16px);
  font-size:inherit; line-height:1.3; font-variant-numeric:tabular-nums;
}
.fp-decision-trail[data-active^=observation] {--dt-accent:var(--dt-context)}
.fp-decision-trail[data-active=outcome] {--dt-accent:var(--dt-red)}
.fp-decision-trail:is([data-active=decision],[data-active^=following]) {--dt-accent:var(--dt-action)}
.fp-decision-trail * {box-sizing:border-box; min-width:0}
.fp-decision-trail button {font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer}
.fp-decision-trail button:focus-visible {outline:3px solid var(--dt-ink); outline-offset:4px}
.fp-decision-trail .dt-head,.fp-decision-trail .dt-tabs {display:flex; align-items:center; padding-inline:1.1rem; gap:1rem}
.fp-decision-trail .dt-head {justify-content:space-between; padding-block:1rem .3rem}
.fp-decision-trail .dt-head h3 {font:inherit; font-size:1.14em; font-weight:700; margin:0; color:inherit}
.fp-decision-trail small {color:var(--dt-muted); font-size:.79rem; margin:0; line-height:1.35}
.fp-decision-trail .dt-replay {
  display:flex; align-items:center; justify-content:center; background:var(--dt-ink); color:var(--dt-bg);
  font-weight:600; font-size:.85em; gap:.4rem; border-radius:2rem; min-height:42px; padding:.4rem .95rem;
}
.fp-decision-trail .dt-tabs button {
  min-height:44px; border-bottom:3px solid transparent; font-size:.9em; font-weight:600; color:var(--dt-muted)
}
.fp-decision-trail .dt-tabs button[aria-pressed=true] {border-color:var(--dt-action); color:var(--dt-ink)}
.fp-decision-trail .dt-paper {
  padding:1.1rem 2.5% 1.5rem; border-top:1px solid var(--dt-line); border-radius:0 0 var(--fp-radius-panel,16px) var(--fp-radius-panel,16px);
  background:radial-gradient(circle,color-mix(in srgb,var(--dt-ink) 10%,transparent) .8px,transparent 1px) 0 0/20px 20px,
    radial-gradient(ellipse at top left,color-mix(in srgb,var(--dt-gold) 13%,transparent),transparent 72%),
    radial-gradient(ellipse at bottom right,color-mix(in srgb,var(--dt-action) 10%,transparent),transparent 75%);
}
.fp-decision-trail .dt-note {
  padding:.62rem .9rem; border:1.5px solid var(--dt-accent); border-radius:14px;
  background:var(--dt-bg); min-height:6rem; font-size:.94em; line-height:1.4;
  box-shadow:0 6px 17px color-mix(in srgb,var(--dt-accent) 12%,transparent);
}
.fp-decision-trail .dt-note b {
  display:inline-block; padding:.14rem .55rem; border-radius:2rem; font-size:.83em;
  background:color-mix(in srgb,var(--dt-accent) 15%,var(--dt-bg));
}
.fp-decision-trail .dt-note span {display:block; margin-top:.24rem; text-wrap:pretty; font-weight:500}
.fp-decision-trail .dt-chart {
  display:grid; grid-template-columns:24% 6% 18.5% 5% 20% 8% 18.5%; align-items:center; padding-top:2rem;
}
.fp-decision-trail .dt-chart[data-count="0"] {grid-template-columns:27% 7% 28% 11% 27%; padding-inline:4%}
.fp-decision-trail .dt-group,.fp-decision-trail .dt-fork {
  position:relative; display:grid; gap:1rem; grid-auto-rows:1fr; align-self:stretch;
}
.fp-decision-trail .dt-group {
  padding:.86rem .52rem .58rem; gap:.75rem; border-radius:18px;
  border:2px dashed color-mix(in srgb,var(--dt-context) 62%,var(--dt-bg));
  background:color-mix(in srgb,var(--dt-context) 7%,transparent)
}
.fp-decision-trail .dt-group b {
  position:absolute; left:50%; top:0; transform:translate(-50%,-58%); border-radius:1rem;
  padding:.18rem .38rem; color:color-mix(in srgb,var(--dt-context) 57%,var(--dt-ink));
  background:color-mix(in srgb,var(--dt-context) 14%,var(--dt-bg)); width:max-content;
  max-width:98%; text-align:center; font-size:.73rem; line-height:1.1;
}
.fp-decision-trail .dt-node {
  --tone:var(--dt-action); display:flex; flex-direction:column; position:relative; align-items:center; justify-content:center;
  background:var(--dt-bg); padding:.75rem .32rem; min-height:6.65rem; border-radius:14px; gap:.25rem; text-align:center;
  color:var(--dt-ink); font-size:clamp(.84rem,2.3cqi,1rem); box-shadow:0 6px 14px color-mix(in srgb,var(--dt-ink) 7%,transparent);
  border:1.5px solid color-mix(in srgb,var(--tone) 48%,var(--dt-line));
}
.fp-decision-trail .dt-node strong {font-weight:680; text-wrap:balance; line-height:1.22}
.fp-decision-trail .dt-node small {font-size:.76rem; text-wrap:balance}
.fp-decision-trail .dt-icon {color:var(--tone); display:flex; margin-bottom:.1rem}
.fp-decision-trail .dt-icon svg {width:1.48rem; height:1.48rem}
.fp-decision-trail .dt-node:is([aria-pressed=true],:hover):not(.dt-diamond,.dt-muted) {
  box-shadow:0 0 0 2px var(--dt-bg),0 0 0 4px var(--tone),0 6px 16px color-mix(in srgb,var(--tone) 25%,transparent);
  background:color-mix(in srgb,var(--tone) 6%,var(--dt-bg)); border-color:var(--tone);
}
.fp-decision-trail .dt-node.dt-observation {--tone:var(--dt-context)}
.fp-decision-trail .dt-node.dt-source,.fp-decision-trail .dt-node.dt-status {--tone:var(--dt-gold)}
.fp-decision-trail :is(.dt-source,.dt-status) .dt-icon {color:color-mix(in srgb,var(--dt-gold) 76%,var(--dt-ink))}
.fp-decision-trail .dt-node.dt-error {--tone:var(--dt-red); border-color:var(--tone)}
.fp-decision-trail .dt-badge {
  position:absolute; top:-8px; right:0; font-size:1.12rem; font-weight:bold; line-height:1.2;
  width:1.32rem; border-radius:50%; background:var(--tone); color:var(--dt-bg)
}
.fp-decision-trail .dt-node.dt-muted {border:1px dashed var(--dt-line); color:var(--dt-muted); background:transparent; box-shadow:none}
.fp-decision-trail .dt-node.dt-muted span {font-size:1.15rem}
.fp-decision-trail .dt-node.dt-diamond {
  isolation:isolate; aspect-ratio:1; padding:0 14%; background:none; border:none; box-shadow:none; min-height:0;
}
.fp-decision-trail .dt-diamond small {font-size:.7rem}
.fp-decision-trail .dt-diamond::before {
  content:""; position:absolute; inset:14.7%; transform:rotate(45deg); border-radius:12%; z-index:-1;
  background:var(--dt-bg); border:2px solid var(--dt-action);
}
.fp-decision-trail .dt-diamond:is(:hover,[aria-pressed=true])::before {
  box-shadow:0 0 0 3px color-mix(in srgb,var(--dt-action) 28%,transparent);
}
.fp-decision-trail .dt-branches,.fp-decision-trail .dt-join,.fp-decision-trail .dt-link {
  position:relative; align-self:stretch; color:var(--dt-action); pointer-events:none;
}
.fp-decision-trail .dt-join {color:var(--dt-context); opacity:.88}
.fp-decision-trail [data-count="1"] .dt-group {align-self:center}
.fp-decision-trail :is(.dt-branches,.dt-join) svg {position:absolute; inset:0; width:100%; height:100%}
.fp-decision-trail .dt-narrow {display:none}
.fp-decision-trail :is(.dt-branches,.dt-join) path {
  fill:none; stroke:currentColor; stroke-width:2.5; vector-effect:non-scaling-stroke
}
.fp-decision-trail .dt-join path,.fp-decision-trail .dt-branches .dt-skip {stroke-width:1.65; stroke-dasharray:4 4}
.fp-decision-trail .dt-branches .dt-skip {stroke:var(--dt-muted); opacity:.6}
.fp-decision-trail .dt-branches span {
  position:absolute; top:32%; left:50%; white-space:nowrap; width:max-content; transform:translate(-50%,-50%); padding:3px 6px;
  font-size:.74rem; font-weight:650; color:var(--dt-muted); background:var(--dt-bg); border-radius:15px; border:1px solid var(--dt-line)
}
.fp-decision-trail .dt-branches span:last-child {top:68%; background:var(--dt-action); color:var(--dt-bg); border-color:transparent}
.fp-decision-trail .dt-link::before {content:""; position:absolute; top:calc(50% - 1px); width:100%; border-top:2.5px solid}
.fp-decision-trail :is(.dt-link,.dt-branches)::after {
  content:""; position:absolute; right:1px; top:50%; transform:translateY(-50%); width:9px; height:11px;
  background:currentColor; clip-path:polygon(0 0,100% 50%,0 100%)
}
.fp-decision-trail .dt-branches::after {top:75%}
.fp-decision-trail :is(.dt-link,.dt-branches)[data-reverse=true]::after {
  left:2px; right:auto; top:50%; transform:translateY(-50%) rotate(180deg)
}
.fp-decision-trail .dt-sequence {padding-top:1.8rem; display:flex; align-items:stretch}
.fp-decision-trail .dt-next {display:contents}
.fp-decision-trail .dt-next .dt-link {flex:0 0 5%}
.fp-decision-trail .dt-sequence .dt-node {flex:1; min-height:8rem}
.fp-decision-trail .dt-sequence .dt-status {margin-left:5%}
@media (prefers-reduced-motion:no-preference) {
  .fp-decision-trail .dt-node {transition:background-color .16s,box-shadow .16s}
  .fp-decision-trail[data-traced=true] .dt-node[aria-pressed=true] {animation:dt-focus .48s ease-out}
  @keyframes dt-focus {40% {transform:scale(1.045)}}
  .fp-decision-trail[data-traced=true] .dt-group {animation:dt-glow .75s ease-out 1s}
  @keyframes dt-glow {50% {border-color:var(--dt-context); background:color-mix(in srgb,var(--dt-context) 20%,transparent)}}
}
@container decision-trail (max-width:590px) {
  .fp-decision-trail .dt-head,.fp-decision-trail .dt-tabs {padding-inline:.76rem; gap:.72rem}
  .fp-decision-trail .dt-head h3 {font-size:1rem}
  .fp-decision-trail .dt-head small {font-size:.74rem}
  .fp-decision-trail .dt-replay {padding:.25rem .65rem; gap:.26rem; font-size:.78em}
  .fp-decision-trail .dt-paper {padding:.8rem .8rem 1rem}
  .fp-decision-trail .dt-note {font-size:.87rem; min-height:6.65rem; padding:.62rem}
  .fp-decision-trail .dt-chart, .fp-decision-trail .dt-chart[data-count="0"] {grid-template-columns:1fr; padding:1.52rem 0 0}
  .fp-decision-trail .dt-group,.fp-decision-trail .dt-fork {grid-auto-flow:column; grid-auto-columns:1fr; gap:.85rem}
  .fp-decision-trail .dt-group {padding:.9rem .45rem .55rem}
  .fp-decision-trail .dt-node {min-height:5.65rem; padding:.48rem .25rem; gap:.18rem}
  .fp-decision-trail .dt-node.dt-source {justify-self:center; display:grid; grid-template-columns:auto auto; min-height:4.2rem; column-gap:.65rem; padding:.62rem 1rem}
  .fp-decision-trail .dt-source .dt-icon {grid-row:span 2}
  .fp-decision-trail .dt-node.dt-diamond {width:128px; padding:0 19px; justify-self:center}
  .fp-decision-trail .dt-chart[data-count="1"] .dt-group {margin-inline:12%}
  .fp-decision-trail .dt-join {height:29px}
  .fp-decision-trail .dt-branches {height:52px}
  .fp-decision-trail .dt-wide {display:none}
  .fp-decision-trail .dt-narrow {display:block}
  .fp-decision-trail .dt-branches span {top:50%; left:32%}
  .fp-decision-trail .dt-branches span:last-child {top:50%; left:68%}
  .fp-decision-trail .dt-link {height:24px}
  .fp-decision-trail .dt-link::before {top:0; left:calc(50% - 1px); height:100%; width:0; border-left:2.5px solid; border-top:0}
  .fp-decision-trail :is(.dt-link,.dt-branches)::after {left:50%; top:auto; bottom:0; transform:translateX(-50%) rotate(90deg)}
  .fp-decision-trail .dt-branches::after {left:75%}
  .fp-decision-trail :is(.dt-link,.dt-branches)[data-reverse=true]::after {left:50%; top:1px; transform:translateX(-50%) rotate(270deg)}
  .fp-decision-trail .dt-sequence {flex-direction:column; padding-top:.9rem}
  .fp-decision-trail .dt-next .dt-link {flex:0 0 24px}
  .fp-decision-trail .dt-sequence .dt-node {min-height:4.4rem; display:grid; grid-template-columns:2rem auto; column-gap:.8rem}
  .fp-decision-trail .dt-sequence .dt-icon {grid-row:span 2}
  .fp-decision-trail .dt-sequence .dt-status {margin:1.6rem 0 0}
}
`;
