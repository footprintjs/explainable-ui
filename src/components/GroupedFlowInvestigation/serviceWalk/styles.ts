import { theme } from "../../../theme";

/** Local container queries also work in narrow desktop panels and split views. */
export const styles = `
.fp-sw {
  --sea: ${theme.primary}; --rose: ${theme.error}; --gold: color-mix(in srgb, ${theme.warning} 70%, ${theme.textPrimary});
  --muted: ${theme.textSecondary}; --surface: ${theme.bgElevated}; --ink: ${theme.textPrimary};
  --rule: ${theme.border}; --wire: color-mix(in srgb, var(--muted) 50%, var(--rule));
  container: service / inline-size; min-width: 0; width:100%; box-sizing:border-box;
  border:1px solid var(--rule); border-radius:18px; overflow:hidden;
  box-shadow:0 3px 12px color-mix(in srgb, var(--ink) 4%, transparent); line-height:1.32; font-size:14px;
}
.fp-sw *, .fp-sw *::before, .fp-sw *::after { box-sizing:border-box; }
.fp-sw button { font:inherit; color:inherit; cursor:pointer; margin:0; text-align:center;
  text-transform:none; letter-spacing:normal; transition:box-shadow .18s, border-color .18s; }
.fp-sw button:focus-visible, .fp-sw:focus-visible { outline:3px solid ${theme.tracing}; outline-offset:-3px; }
.fp-sw .fp-sw-start,.fp-sw-bar { display:flex; align-items:center; gap:12px; width:100%; text-align:left;
  border:0; padding:14px 18px; background:transparent; }
.fp-sw .fp-sw-start:hover { background:color-mix(in srgb, var(--sea) 6%, var(--surface)); }
.fp-sw strong { color:inherit; font-weight:650; line-height:1.25; overflow-wrap:anywhere; }
.fp-sw small { font-size:11px; color:var(--muted); display:block; font-weight:550; margin-bottom:3px; }
.fp-sw-bar strong, .fp-sw-start strong { font-size:17px; letter-spacing:-.025em; }
.fp-sw .fp-sw-action { display:inline-flex; align-items:center; justify-content:center; margin-left:auto;
  min-height:42px; flex:none; gap:6px; padding:8px 14px; font-size:13px; font-weight:650;
  border:1px solid color-mix(in srgb, var(--sea) 22%, var(--surface)); border-radius:24px; color:var(--sea); background:color-mix(in srgb, var(--sea) 6%, var(--surface)); }
.fp-sw-start .fp-sw-action { background:var(--sea); color:${theme.onPrimary}; border-color:var(--sea); }
.fp-sw-action svg { width:16px; height:16px; }
.fp-sw-badge { display:grid; place-items:center; height:42px; width:42px; flex:none; border-radius:50%;
  background:color-mix(in srgb, var(--rose) 7%, var(--surface)); color:var(--rose); }
.fp-sw-plot {
  display:grid; align-items:stretch; grid-template-columns:1fr 7% 1fr 6% 1fr 6% 1fr; grid-template-rows:1fr 1fr;
  grid-template-areas:"check fork clock . choice . stop" "check fork timeout . retry . reply";
  row-gap:22px; padding:24px 20px; color:var(--ink); border-block:1px solid var(--rule);
  background:radial-gradient(color-mix(in srgb, var(--muted) 15%, transparent) .95px, transparent 1.1px) 0 0/15px 15px,
    linear-gradient(132deg,color-mix(in srgb, var(--gold) 5%, var(--surface)),color-mix(in srgb, var(--muted) 5%, var(--surface)) 55%,color-mix(in srgb, var(--sea) 7%, var(--surface)));
}
.fp-sw .fp-sw-node { --tone:var(--sea); display:flex; gap:5px; flex-direction:column; justify-content:center;
  align-items:center; background:var(--surface); min-width:0; width:100%; border:1px solid color-mix(in srgb, var(--muted) 33%, var(--surface)); border-radius:15px;
  box-shadow:0 4px 8px color-mix(in srgb, var(--ink) 5%, transparent); font-size:14px; padding:12px 5px; }
.fp-sw-node[data-step=check] { align-self:center; }
.fp-sw .fp-sw-node[data-step=stop] { --tone:var(--rose); border-color:color-mix(in srgb, var(--rose) 65%, var(--surface)); background:color-mix(in srgb, var(--rose) 4%, var(--surface)); }
.fp-sw .fp-sw-node[data-step=clock] { --tone:var(--gold); border-color:color-mix(in srgb, var(--gold) 70%, var(--surface)); background:color-mix(in srgb, var(--gold) 7%, var(--surface)); }
.fp-sw .fp-sw-node[data-step=choice] { border-radius:28px; }
.fp-sw .fp-sw-node[data-step=reply] { background:color-mix(in srgb, var(--sea) 4%, var(--surface)); border-color:color-mix(in srgb, var(--sea) 48%, var(--surface)); }
.fp-sw .fp-sw-node[data-step=timeout] { --tone:var(--muted); }
.fp-sw .fp-sw-node[aria-pressed=true], .fp-sw .fp-sw-node:hover {
  border-color:var(--tone); box-shadow:0 0 0 1px var(--tone),0 0 0 5px color-mix(in srgb,var(--tone) 11%,transparent); }
.fp-sw-node svg { color:var(--tone); }
.fp-sw-node span { font-weight:600; font-size:12px; font-variant-numeric:tabular-nums; color:var(--tone); }
.fp-sw-edge { align-self:center; position:relative; height:12px; color:var(--wire); margin:0 5px; }
.fp-sw-edge.fp-sw-back { transform:rotate(180deg); }
.fp-sw-edge i { height:2px; width:100%; background:currentColor; position:absolute; left:0; top:5px; }
.fp-sw-edge b { position:absolute; right:0; top:2px; width:8px; height:8px; border:solid currentColor;
  border-width:2px 2px 0 0; transform:rotate(45deg); }
.fp-sw-edge[data-walk] { color:var(--sea); animation:fp-sw-trace .54s ease-out backwards; }
.fp-sw-edge[data-walk] i { height:3px; }
.fp-sw-edge[data-walk] b { border-width:3px 3px 0 0; }
@keyframes fp-sw-trace { from { clip-path:inset(-4px 100% -4px -4px); } to { clip-path:inset(-4px); } }
.fp-sw-fork { grid-area:fork; position:relative; color:var(--wire); margin-inline:2px; }
.fp-sw-fork:before { content:""; position:absolute; top:50%; width:37%; border-top:2px solid; }
.fp-sw-fork i,.fp-sw-fork b { position:absolute; left:35%; width:65%; height:calc(25% + 6px); border:solid; }
.fp-sw-fork i { bottom:50%; border-width:2px 0 0 2px; border-radius:18px 0 0; }
.fp-sw-fork b { top:50%; border-width:0 0 2px 2px; border-radius:0 0 0 18px; }
.fp-sw-note { display:flex; padding:14px 18px; gap:10px; align-items:center; font-size:14px; line-height:1.45; }
.fp-sw-note svg { color:var(--sea); flex:none; width:19px; height:19px; }
@container service (max-width:640px) {
  .fp-sw .fp-sw-start,.fp-sw-bar { padding:12px; gap:8px; }
  .fp-sw-badge { display:none; }
  .fp-sw-bar strong,.fp-sw-start strong { font-size:15px; }
  .fp-sw .fp-sw-action { padding:8px 11px; font-size:12px; }
  .fp-sw-plot { padding:14px; grid-template-columns:minmax(0,1fr) minmax(0,1fr); column-gap:14px; row-gap:0;
    grid-template-rows:auto 26px auto 28px auto 28px auto;
    grid-template-areas:"check check" "fork fork" "clock timeout" ". ." "choice retry" ". ." "stop reply"; }
  .fp-sw .fp-sw-node { padding:8px 4px; gap:3px; font-size:13px; border-radius:12px; }
  .fp-sw .fp-sw-node[data-step=check] { flex-direction:row; width:fit-content; justify-self:center; padding:9px 13px; gap:8px; }
  .fp-sw-node svg { width:21px; height:21px; }
  .fp-sw-edge { width:18px; margin:0; justify-self:center; transform:rotate(90deg); }
  .fp-sw-edge.fp-sw-back { transform:rotate(-90deg); }
  .fp-sw-edge:nth-of-type(2) { grid-area:4/1; }
  .fp-sw-edge:nth-of-type(3) { grid-area:6/1; }
  .fp-sw-edge:nth-of-type(4) { grid-area:4/2; }
  .fp-sw-edge:nth-of-type(5) { grid-area:6/2; }
  .fp-sw-fork { margin:0; }
  .fp-sw-fork:before { top:0; height:38%; width:0; left:50%; border-left:2px solid; }
  .fp-sw-fork i,.fp-sw-fork b { top:36%; height:64%; width:calc(25% + 4px); }
  .fp-sw-fork i { left:auto; right:50%; }
  .fp-sw-fork b { left:50%; border-width:2px 2px 0 0; border-radius:0 18px 0 0; }
  .fp-sw-note { min-height:62px; padding:10px 12px; font-size:13px; }
}
@media (prefers-reduced-motion:reduce) {
  .fp-sw-edge[data-walk] { animation:none; }
  .fp-sw button { transition:none; }
}
`;
