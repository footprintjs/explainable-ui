# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [4.2.0] - 2026-12-19

### Added

- The recording entry and Scoped Backtrack now accept Foottrace 4. Development uses FootPrintJS 15.2.0. The packaged recording entry is tested without an engine. Version 3.3.1 and later 3.x readers remain supported.
- Investigation panels and grouped diagrams now label recorded computations as derived data links. They still reject computations presented as control flow.

## [4.1.0] - 2026-12-15

### Added

- `DecisionTrail` displays a saved decision with backward replay, dotted context links and a separate view of later events. Hosts supply the evidence, labels and icons.

- Guided investigations can show the recorded wait decision and the later retry in separate paths. Replaying a path never calls the service.

- Opt-in guided investigations show a recorded path back to a supported source, a replay with reduced-motion support and an action to inspect that source’s impact. Hosts may supply a short note for one matching recording, selection and cause.

## [4.0.1] - 2026-12-14

### Maintenance

- Use FootPrintJS 15.0.0 to generate and check recordings. The historical
  fixtures still use 9.15.1. Runtime peer requirements are unchanged.

## [4.0.0] - 2026-12-13

Promotes the rendering and recorded-evidence changes tested in 4.0.0-rc.1.

### Breaking changes

- The `/record` reader, its controlled time slider and scoped Backtrack now require `foottrace@^3.3.1` instead of `^2.3.1`. The minimum reader rejects ambiguous lookups at duplicate full addresses. Upgrade readers and producers together, refresh the lockfile and check `npm ls foottrace --all` for duplicate installations. Node 22 remains the minimum.

### Installation

- For graphs at the root entry or `/flowchart`, install React, React DOM, `@xyflow/react@^12` and `dagre@^0.8.5`. Graph-only applications can omit Foottrace. For `/record` alone, install React and Foottrace. The graph peers are optional at installation time.

### Added

- Draw application-supplied geometry, node and edge activity, measured progress, health and confirmed removal in flat and isometric views. Sparse appearance changes use the shared replay step.

## [3.0.0] - 2026-11-27

### Added

- Investigation and failure explanation views can display record quotations as clearly marked text parts.
- `FailureExplanationView` accepts an optional `emptyUnknownsText` host statement beside its empty-list disclaimer. The `InvestigationPort.explain` result now types the backward coverage already rendered in directional mode.
- Hosts can call `fitInvestigationExplanation` to keep a large investigation visible. The panel reports how many evidence references were omitted and how many gap occurrences a grouped row represents.

### Fixed

- Backtrack keeps recorded reads of unset keys when a run is saved and reopened.

### Breaking

- Applications using `/record` or scoped Backtrack must install `foottrace@^2.3.1`, which includes the browser replay fix. Foottrace remains optional for graph-only applications.
- Requires Node 22 or newer.
- `checkFailureExplanationDisplay` now returns `text`, `configuredText`, `summary`, and each `unknowns` item as a string or a list of text parts. Update TypeScript readers to handle both forms, or keep passing strings and narrow each returned value with `typeof value === 'string'`.
- TypeScript now checks `backward` when a port returns it. If a separately constructed result inferred `string` for a confidence or gap code, declare it with `satisfies InvestigationResult` at construction.
- Explanation rows now recognize `omittedReferences`, and gap rows also recognize `occurrences`. Hosts already using those names for unrelated values should rename those fields. When supplied, they must be own data properties with positive safe integer counts (`occurrences` starts at two).

## [2.2.1] - 2026-11-23

### Fixed

- Large recorded runs can open in progressive replay. The root snapshot has a separate bounded copy budget for the execution tree, commit history, and shared state.

## [2.2.0] - 2026-11-18

### Changed

- Backtrack in Shell and the record lens can follow a recorded output handoff to the exact write inside a local subflow. The slider follows the selected writer, and Return restores the original question. When the recording cannot identify the writer, Backtrack shows the reason at the boundary.
- Record consumers use `foottrace@^2.1.0`. The peer remains optional for graph-only applications.
- Live chart integration tests now use FootprintJS 14. The golden recording generator keeps FootprintJS 9.15.1 so older recordings remain covered.

## [2.1.0] - 2026-11-17

### Changed

- Live recorder integrations can call `source.requestUpdate(readCohort)` to capture and publish the latest cumulative recording once per visual update.
- Flat and isometric charts reuse unchanged nodes and edges during playback and index repeated stage visits and edge routes.
- Backtrack reuses recording-scoped lookups for historical reads and retains a bounded set of recent Foottrace results.
- Long recordings group the segmented slider into at most 128 visual marks and offer an exact step-number field in the inspector. Each recorded stop remains selectable.

## [2.0.0] - 2026-11-17

### Added

- Add consumer-owned drawings and attachment points to flat and isometric charts, with shared node and edge appearance for live and recorded activity, measured progress, and confirmed removal.
- Read supported Foottrace 2 sources through a separate `/record` entry. Share one canonical stop across the state and causal reader, time slider and host diagram. The Pages example uses each source's own data and optional timing.

### Breaking

- Graph dependencies are now explicit peers for root and `/flowchart` consumers. Migration: install React, ReactDOM, `@xyflow/react@^12` and `dagre@^0.8.5` in graph applications. Record-only consumers install React and `foottrace@^2.0.0`.

## [1.1.1] - 2026-11-17

### Fixed

- Let public `buildTraceWalk` consumers supply the currently admitted native
  runtime snapshot to receive captured child-output handoff targets. The shared
  controller delegates to the same reader; exact scope and read cutoffs remain
  intact, and cold or missing child evidence stays unknown. No extra cursor or
  inferred output mapping is introduced.

## [1.1.0] - 2026-11-17

### Added

- Add a shared React-headless `LensControllerProvider` and `useLensController`
  for recording, exact scope, playback, Activity and Backtrack data/commands.
  Custom views and the default Shell share one owner; `LensReplayControls` and
  `CommentaryPanel` bind directly to it. Expose data-only recording status and
  preserve creator-owned source disposal.
- Add optional visible range transport through props and JSON replay controls,
  without per-stage tick DOM. Segmented presentation remains the default;
  explicit props override individual JSON fields and both modes retain the
  same discrete cursor and Backtrack stop policy.
- Add optional linear/logarithmic recorded-duration sequence geometry and a
  public cached `replayAxis` for custom controls, with timing availability and
  honest equal-spacing fallback. Reading pace and recorded duration remain
  separate; the axis does not invent elapsed parallel wall-clock time.
- Add a shared-controller consumer example using the existing recorded
  parallel 35 and measured-retry scenarios, with custom controls, admitted evidence previews and
  optional standard presenters. Infrastructure hardware drawings remain in
  consumer-owned examples.

### Fixed

- Raise compatible development-tool minimums for security fixes while retaining the Node 20/22 test lanes. The build uses a narrowly scoped, verified esbuild override rather than silently moving to a Node-22-only toolchain.
- Retain each CI lane's actual dependency graph, full and production audit reports, and original audit exit codes. Unresolved upstream development-tool findings remain explicitly reported; collecting evidence does not mark an audit clean.

## [1.0.1] - 2026-11-17

### Added

- Fixed semantic section hooks in `FailureExplanationView` for scoped host lookup,
  preserving unique accessible heading IDs and whole-view refusal.

- Add host preflight checks for the existing bounded attention,
  text/relationship and failure-explanation display projections, with fixed
  public limits and schema-only refusal diagnostics. Components and preflight
  share the same parsers; reader-facing refusal and evidence semantics stay
  unchanged.

- Add optional directional coverage presentation to standalone and grouped
  investigation panels, with separate source-reported coverage contexts and
  lossless gap disclosures. Preserve default presentation, original display
  limits, explicit query ownership and canonical evidence.

- Expose `investigationGapMessage` for canonical gap sentences and optional host
  mark labels in standalone and grouped investigation panels, preserving the
  recorded enum, evidence and default wording.

- Add cumulative same-run live recording updates and opt-in lazy recorded
  subflows through a shared recording source, task/idle preparation,
  frame-batched ready publication and an optional host-owned worker bridge.
  ExplainableShell and TraceViewer expose themed loading/error/retry states
  through props and JSON layout options while preserving exact invocation
  identity and Backtrack evidence handling. Live updates retain the selected
  runtime stage when parallel branches grow, publish complete cohorts without
  dropping recorded events and refuse rewritten history.

### Changed

- Add optional host-declared HIGH, MEDIUM, LOW and UNVERIFIED finding levels, shown as neutral badges without inferring confidence, verification or ranking findings.

Migration: `level` is now a recognized own data field on canonical display findings. An own invalid value or accessor that was previously ignored now refuses the whole explanation. Supply an exact supported host level, omit unsupported metadata or keep it outside this recognized field. Missing, own-undefined and inherited-only levels retain the previous unlabelled DTO, markup and usage.

Accepted level strings now consume their UTF-16 length under the existing aggregate text budget, including repeated occurrences. A formerly accepted model near that limit may therefore refuse after adding a level that was previously ignored. Keep the complete model within the unchanged limits; this change does not raise budgets, truncate evidence or partially display a refused model.

### Fixed

- Clarified that an empty supplied unknowns list does not establish that
  everything is known, while retaining the evidence-verification disclaimer.

- Grouped investigations frame the selected reference and returned recorded
  sources or affected items together on narrow screens, including relationship
  captions. Ancestor containers no longer pull unrelated items into the fit.
  Explicit one-card focus, deliberate folds and manual camera ownership remain
  available; existing routed self-links include their own paint bounds.

- Show other candidates without a self-investigation entry in standalone and
  grouped investigation panels. Preserve the selected item's supplied candidate
  membership, canonical results, uncertainty, evidence and root decisions.

- Built-in state, diff, result and debug views display accepted BigInt, Date,
  Map and Set values through a shared bounded formatter. Unsafe or truncated
  values have explicit markers; recorded getters and serialization methods are
  not invoked.

- Recorded-value comparisons report unavailable for unsupported nested data
  instead of claiming a known change, without altering admitted-source history
  equality.

### Documentation

- Documented finding-code grammar, standalone light-theme wrappers and the
  existing recorded-path versus grouped backward-graph composition.

## [1.0.1-rc.1] - 2026-11-17

- Release candidate on npm `next`. See the [prerelease notes](https://github.com/footprintjs/explainable-ui/releases/tag/v1.0.1-rc.1).

## [0.46.0] - 2026-11-16

### Added

- Optional built-in Isometric rendering through `TraceFlow.renderer`,
  `TracedFlow.renderer`, `ExplainableShell.flowchart`, `TraceViewer.flowchart`
  and JSON `layout.flowchart.renderer`. Flat remains the default; explicit
  props override JSON and custom renderers retain control. SVG stage drawings,
  connectors, grid and projected layout share the existing cursor and theme
  adapters, without an additional stylesheet or 3D dependency.
- Paper light/dark presets and optional `tokens.nodes` paint controls for stage,
  decision, pill and group cards, including borders, radii, shadows and status
  cues. Theme and renderer choices remain independent.
- Seven recorded workflow examples with Recorded / Built-in / Custom SVG node
  icon selection, with Custom SVG selected initially, and a hosted preview.
  The recordings use published FootprintJS 13.0.0 and Foottrace 2.0.0 with
  canonical read capture and retained registry integrity metadata.

### Fixed

- Backtrack follows the read prefix captured for each written value at its
  exact commit, connecting canonical nested reads to their recorded writers.
  Explicit empty prefixes stay empty; later reads from the same visit do not
  become earlier outputs' inputs. Legacy dotted and namespace-ambiguous reads
  remain unresolved rather than gaining inferred links.
- Backtrack retains the producer's canonical-path discriminator through saved
  recording and subflow projections, presents readable paths, and restores the
  originating Activity stage, selected variable and keyboard focus on return.
- Backtrack, Activity and stage inspection bind reads using recorded native
  `beganAt` / `sawUntil` windows while preserving native indices through subflow
  filtering. Overlapping writes, parent/child replacements, ambiguous legacy
  namespaces and unsafe timing remain unresolved. Read questions keep their
  reader window across source follows and returns; empty exit/repeat bookends
  cannot silently move a stage's read time.
- Legacy fan-in expands shared read ingredients once per commit, avoiding
  quadratic traversal when one stage writes many outputs.
- `TraceViewer` no longer forwards an implicit deprecated `tabs` value, so
  default saved-recording consumers avoid an unnecessary deprecation warning.
- Switching Flat / Isometric retains the shared cursor, investigation and custom
  controls; grouped geometry and authored node/edge overrides remain respected.

## [0.45.0] - 2026-11-16

### Added

- `ExplainableShell.layout` and `TraceViewer.layout` accept a JSON-compatible
  `LensLayoutDefinition` for arranging the shared time controls, flowchart,
  developer details, commentary and timeline. Time controls and flowchart remain
  required; optional surfaces hide when omitted, repeated areas span cells and
  narrow screens stack in first-appearance order. A combined `details` area
  retains the Developer / Commentary buttons and cannot mix with separate
  developer/commentary areas. The default arrangement is unchanged, and
  `renderLayout` takes precedence. Root types include `LensLayoutDefinition`
  and `LensLayoutSurface`.
- The details pane switches between **Developer** and **Commentary** while
  retaining the same chart, selected stage, time controls and drill scope.
  `ExplainableShell.defaultView` defaults to `"developer"`; `"story"` opens
  Commentary. Controlled `view` and `onViewChange` support host state; a
  controlled value without a callback fixes the audience and shows its label.
  Commentary defaults to a readable 2,000 ms replay interval with automatic
  playback still off. `TraceViewer` forwards the same audience options.
- `commentary` configures the full Lens commentary title, entry renderer, empty text,
  line limit, stage grouping, entry-type badges, prefix or current-visit presentation
  and cursor following. The full Lens defaults to the existing accumulated transcript,
  grouped by stage, scrolling with the cursor and hiding entry-type badges; hosts may opt out of
  following or explicitly select current-visit prose. Standalone/basic
  `CommentaryPanel` keeps its log, ungrouped, no-follow and visible-badge defaults.
  `surfaces.commentary` and the public `CommentaryPanel` also work inside a
  full Lens custom layout without a second cursor or narrative recording.
- Shared `replayControls` options configure previous/next, play/pause, slider
  visibility and a fixed interval on `ExplainableShell`, `TimeTravelControls`,
  `TimeTravelBar` and `ExplainableView`. Visibility defaults remain on.
  Root types include `LensView`, `LensCommentaryOptions` and
  `ReplayControlsOptions`. A public `examples/story-commentary` consumer
  demonstrates details switching and customized commentary.
- Inspector **Activity** combines one exact visit's recorded narrative, read
  keys, committed state changes and decisions. Variable inspection preserves
  stage context and can enter the existing backtracking rail with distinct
  read/write cutoffs. Root exports include `StageActivityPanel`,
  `projectStageActivity`, `formatStageActivitySummary` and their types.
- Activity reports narrative operation labels, writer-end value previews,
  unknown before-values and stage-linked log coverage explicitly; it does not
  infer read-time values, every intermediate assignment or predicate source.
  Reads reported after an in-stage write remain unresolved instead of pointing
  to a different pre-stage value. Proven value-free exit/repeat bookkeeping
  rows preserve raw trace cutoffs without becoming extra visits or writes.
- Activity-started backtracking retains a names-only stage/variable origin.
  Its primary return action, Escape and the Activity tab restore the validated
  origin and variable selection; legacy Data Trace Done retains its cursor.
  Optional controlled variable-selection props support standalone Activity and
  Inspector hosts.
- Core Lens design-system tokens cover typography, spacing, component radii,
  borders, elevation, motion, control geometry and paired semantic foregrounds.
  `FootprintTheme.components` provides native-compatible Button, Tab, Input,
  Checkbox, Badge, Code, Tooltip and Icon adapters with inherited overrides.
  Optional `asChild` applies local theme variables without a DOM wrapper,
  preserving a single element child's authored style, ref and events.
- `ExplainableShell.theme` accepts mode, tokens and adapters. Its `renderLayout`
  and `useLensWorkbench` expose the full shell's surfaces, current state and
  validated navigation actions for custom layouts with drill-down/backtracking.
- `TracedFlow` exposes measured-layout options, background/breadcrumb overrides
  and controlled camera/fit settings. Unstyled charts retain interaction and
  geometry, and authored edge style, type and markers take precedence.

### Changed

- Default shell entry is Inspector → Activity, including the unstyled
  Explainable composite. Valid explicit `defaultTab` IDs retain their existing
  destinations. Labels read Run log, Metrics and State; public IDs are unchanged.
- The shell's Run log groups exact visits, collapses operation details and
  reveals the recorded prefix when synchronization is established. Missing or
  ambiguous visit IDs are visibly unsynchronized. Following the cursor is
  opt-in; full-run copying is labelled separately from the selected log prefix.

### Fixed

- Restore stage headings in the Commentary transcript, keeping recorded inner
  comments, decisions, errors and explicitly emitted outcomes with their visit.
  Recorded operations remain expandable, and existing narrative JSON, visit
  IDs and invocation scopes are preserved. `groupByStage` defaults to `true`
  in the full Lens and `false` in standalone/basic `CommentaryPanel`.
- Restore ordinary chart geometry after checking and unchecking the grouping
  checkbox; stale grouped measurements no longer compress the returned chart.
- Keep traced execution nodes readable as workflow context and identify the
  recorded cursor with a VIEWING badge without asserting future completion.
- Metrics separates selected-visit, through-cursor and current-flow values,
  excludes unmatched/ambiguous runtime rows and labels legacy stage-name data
  unscoped. Invalid numeric values remain unavailable, and a source-wide
  `grandTotal` cannot stand in for a child invocation's total.

## [0.44.0] - 2026-11-14

### Added

- Optional `FailureExplanationView` displays a host-admitted problem, recorded
  cause and suggested next step. Canonical text and uncertainty remain visible
  beside clearly labelled business guidance; references are text only, and no
  advice is executed. Missing, malformed or over-budget explanations stay unknown.
- The view retains complete canonical causes, other outcomes and recording
  failures. Recording failures and consequences stay visibly separate from
  causes, including when configured wording is absent or ambiguous.

### Fixed

- Preserve the grouped diagram's current recorded focus and manual camera when
  its container crosses into a narrow layout; initial phone framing no longer
  replaces a later owned request.

## [0.43.0] - 2026-11-14

### Added

- Variable backtracking in `ExplainableShell` keeps Execution as the default
  view, highlighting recorded writers and reads in the built-in workflow.
  The optional Variables map shows recorded stage reads, writer-stage labels
  and writer-snapshot values. Both views and read chips share colors within
  each question; those reads remain conservative evidence, not exact derivation.
- A persistent investigation trail returns to earlier variable questions
  across local and child scopes, restoring the exact invocation, cutoff and
  cursor after validating the current recording.

### Fixed

- Include bounded recorded-read labels in workflow fitting so wide and parallel
  charts keep their evidence labels inside the viewport.
- Grouped investigation and standalone diagrams display admitted `recorded-write`
  data links as retained values, separately from recorded reads, while preserving
  each link's evidence, direction and uncertainty. Missing links remain unknown.
- Show nested commit-path values using inert own-property reads, preserving
  literal dots in keys and refusing inherited fields and accessors.
- Describe recorded read evidence without claiming exact value derivation or
  a proven origin; distinguish trace-stop order from execution position.

### Changed

- `FlowDiagramRecordedRelationship.attribution` also accepts `"recorded-write"`.
  Consumers handling every attribution explicitly must add this value. It means
  an earlier value retained by a partial write, not proven expression derivation.
- Keep the execution renderer mounted across trace view changes and retain
  parent-question context with a Back action when following a child source.
  Short 240 ms position and emphasis transitions respect live reduced-motion
  preferences; unsupported hosts keep motion off.

## [0.42.0] - 2026-11-13

### Added

- `ExplainableShell` can follow recorded output-mapping reads into the exact
  child invocation, including repeated and nested visits. Each scope retains
  its own timeline and recorded cutoff. Source links and copied stories name
  the conservative observed-read prefix; absent, partial or invalid handoffs
  retain the existing unknown boundary. Requires FootPrint recordings made
  with `captureOutputHandoff: true`; `writeProvenance: 'reads-prefix'` adds
  per-write attribution inside each child scope.

### Fixed

- Preserve measured card sizes and chart alignment during layout, replay and
  dependency dimming, including controlled React Flow embeddings (#28).
- Keep playback buttons safe inside forms, react to container resizing,
  deduplicate commentary events and preserve grouped investigation rendering
  across Suspense transitions (#24).

### Changed

- Share recording preparation across React views and separate tracing,
  playback and shell presentation into focused hooks and components (#25–#27).

## [0.41.0] - 2026-11-06

### Added

- `TraceViewer`, `ExplainableShell` and `TimeTravelControls` take an optional
  `autoPlay` prop: a saved run plays from its first stage to its last, once per
  recording, unless the reader asks for reduced motion. Anything the reader does
  stops it for good.

## [0.40.0] - 2026-10-30

### Added

- Optional `GroupedFlowInvestigation` composes the grouped view with the existing
  host-bound investigation controller. Failed-item clicks query canonical recorded
  causes; cause/impact toggles reuse the result, missing references remain unknown,
  and explicit dependency overlays do not change structural layout or branch states.
  Includes one-shot camera intent and bounded, separately admitted recorded links.
  Rounded evidence routes avoid card content and reserve caption space, with
  distinct cause/impact colours and a display-limit notice that preserves the
  recorded result. Decision cards retain their branching role inside a rounded
  rectangle.
  Cause/impact focus separates recorded links from workflow arrows, with a
  query-free whole-flow view, directed entry/exit ports and readable focused
  fitting on narrow screens. Connection details remain accessible while repeated
  visual captions are shown only on interaction in the focused view.
  Forks prefer clear, facing ports and rounded branch paths while retaining safe
  outside detours when the direct approach is obstructed.
  Compatible branches from one exact recorded source can fan out from a common
  visual exit, with separate arrowheads and evidence; incompatible, parallel and
  collapsed-source relationships retain independent exits.

- Optional `GroupedFlowDiagram` and pure `projectGroupedFlowDiagram` for app-supplied,
  instance-bound flow definitions: configurable names/icons, nested expandable groups,
  explicit recorded states and host-provided path emphasis. Missing states remain unknown;
  collapsed connections preserve original edge identities. The renderer does not discover
  causes from structural arrows or infer group success from completed children.
- Offline grouped-flow examples, including repeated nested flows and same-name steps,
  with keyboard controls, mobile selection framing and a portable browser check.

## [0.39.0] - 2026-10-26

### Added

- Optional standalone `InvestigationPanel`, `InvestigationPort`,
  `InvestigationPanelProps` and canonical-derived `InvestigationResult` for
  host-bound, on-demand cause and impact results. Exact opaque node IDs remain
  selected across ordinary rerenders; changing the host binding or closing the
  panel cancels pending work and isolates late responses. Evidence gaps and
  unsupported or oversized results remain unknown. Existing viewers are unchanged.
  Keyboard focus moves into each requested explanation and returns to the original
  attention item when closed, including paged and related-item investigations.

- Variable tracing inside selected recorded subflow invocations. Search,
  ingredient follow and the timeline use the child's own history and tree;
  full mount runtime IDs distinguish repeated invocations and nested scopes.
  Scope changes clear the previous trace, search and fork chooser. Missing
  child evidence has distinct missing, malformed and too-large explanations
  instead of borrowing parent data. Run-wide read coverage accepts no-read
  stages, mount boundaries stay distinct from origins, fresh same-run
  snapshots preserve the question, and a replacement run reconciles every
  panel. Ambiguous clicks offer visit choices; breadcrumbs, copied stories
  and Story entries identify the selected invocation.
  Invocation-start state is a boundary (input mapping or restored state), not
  a child rail step; tracing does not infer parent ancestry or exact read versions.
- Public `TraceWalkScope` options on `buildTraceWalk`/`formatTraceWalk` and
  `projectTraceInvocation` let non-UI tools produce the same scoped text as
  the viewer, including restored invocation state after a pause.

### Changed

- The dev-only Foottrace pin moves from 1.0.1 to 1.7.0 for canonical cause types.
  Public declarations bundle their required canonical types; applications do
  not acquire a Foottrace runtime dependency through the panel. Hosts using
  Foottrace remain responsible for its own runtime requirements and budgets.

- `TraceWalkMissing.reason` adds `"evidence-unavailable"` for missing or refused
  write evidence. Consumers that exhaustively handle the previous union must
  add this case.
- Recorded subflow navigation requires an exact invocation/result association.
  A path-only result alias is no longer used as proof of a visit. Custom hosts
  should key results by the recorded runtime ID or attach the matching result
  to each stage snapshot. Actual dual-keyed current and legacy recordings stay
  readable when exact invocation keys exist; footprintjs 9.0–9.5 path-only
  child records cannot identify a visit and stay unavailable. The direct
  adapter still supports legacy path aliases.
- Trace admission remains bounded by 100,000 inspected items across history
  and tree metadata. This can withhold histories above 50,000 steps; the UI
  reports too-large evidence rather than attempting unbounded work.

### Fixed

- Trace cards and copied/public stories distinguish recorded starting keys from
  absent evidence. Missing writers no longer imply a run input, and root mount
  outputs are described as child computations in the public formatter too.
- Missing write traces return an explicit unknown answer. Shared tree nodes are
  refused before rendering can expand them repeatedly.
- The packed scoped-trace consumer check now runs in CI on Node 22.

- Ordinary full-path step clicks and labels containing slashes navigate the
  timeline instead of attempting a subflow drill. New root runs keep their
  cursor (clamped to available steps), and notices only describe a lost visit.
  Cursor/tab navigation dismisses stale notices and visit choices; chooser
  buttons never submit a hosting form.
- Null inputs and explicit empty Story arrays remain valid across runs.
  Inherited object names cannot become subflow results.
- Iterative recorded-tree conversion opens long linear children without
  exhausting the call stack while preserving branch order, time and memory.
  Malformed children/cycles are refused, and conversion failures name the
  drawing problem instead of reporting a missing invocation.

## [0.38.2] - 2026-10-15

### Fixed

- **The publish workflow installs the way CI does.** 0.38.1 was tagged but
  never published: the publish job's `npm install` crashed on npm 10
  (`edgesOut` of null). `publish.yml` now uses the same pinned installer as
  `ci.yml` and builds before it tests. 0.38.2 carries exactly the 0.38.1
  changes below.

## [0.38.1] - 2026-10-15

### Fixed

- **A new footprintjs narrative kind no longer breaks your build.**
  `NarrativeEntry['type']` was a closed union, so each kind footprintjs added
  (`retry` in 9.15, `attempt` in 10.1) made every app that passes
  `executor.getNarrativeEntries()` to a component here fail to compile. The
  type now keeps the known kinds and accepts any other string.
  `<StoryNarrative>` renders an unknown kind with a plain `◦` badge labelled
  "Narrative entry" and its text as written. It used the `step` badge before,
  which told a screen reader it was a "Data operation".
- **`attempt` entries (footprintjs 10.1) render as their own lines.** Each
  attempt of a retried stage gets one line with an "Attempt" badge, styled
  like `retry`.
- **`overlayFromSnapshot` counts retries on footprintjs 10.1.** It reads each
  stage's `attemptSummary` from the snapshot's tree, subflows included. 10.1
  narrates `attempt` lines instead of `retry` lines, so counting `retry`
  entries would have found no retries. A 9.15–10.0 recording has no summary,
  so its `retry` entries are still counted.

### Changed

- **What the open type means for your own code.** Two effects:
  - Because any string is a valid kind, a `switch` over `entry.type` can no
    longer end in an exhaustive `never` check. Give unknown kinds a default
    branch.
  - A map typed `Record<NarrativeEntry['type'], …>` must now list `attempt`
    as well. Each known kind is still a required key, so the compiler tells
    you when this package adds a kind. A kind footprintjs adds first never
    breaks the build.

## [0.38.0] - 2026-08-19

An audit read this library the way a new consumer does and got stuck on the
first question: **which component do I mount?** Four all-in-one composites ship
here, a fifth front door lives one package over, and no page arbitrated — so
the honest answer was "read four source files and guess". This release answers
it in one table, retires the composite that could never have been the answer,
and closes the documentation and test debt the same audit measured.

### Added

- **"Which component do I mount?" — a decision ladder near the top of the
  README.** Five rows, first-match-wins, and every row names what the choice
  COSTS as well as what it gives: `footprint-viewer` for a recorded
  agentfootprint run (five tabs, one cursor, zero config), `ExplainableShell`
  for a live footprintjs run, `TraceViewer` for a saved one, the
  `ExplainableProvider` surfaces when the layout must be yours, and
  `TraceExplorerShell` when you want the run as commits and chains. The
  boundary is stated rather than implied: the viewer refuses a bare footprintjs
  snapshot and names this shell as where to go — that refusal IS the ladder's
  second row.

- **The wiring you lose by hand-composing, said out loud.** A pane you mount
  yourself only has the props you remember to pass, and two capabilities go
  quiet with no error: the shared cursor, and the value-tracing rail. The
  README now says which component owns each, and points at the viewer's
  capability-accounted slots (a replacement pane gets everything the shipped
  one had; dropping a capability is something you write down, not something
  that happens to you).

- **Every callable export has a README row now — and a test that keeps it that
  way.** `test/packaging/documented-exports.test.ts` parses both barrels, and
  fails on any export that appears in no README table. It found **69**: 31 on
  the root entry, 38 on `/flowchart`, which had grown to ~50 public exports
  while the README named ten. All 69 are documented, grouped by the job they
  do. Type-only exports are deliberately out of scope (`TracedFlowProps` is
  documented by `TracedFlow`), and the two genuinely code-documented helpers
  are allowlisted by name with a reason.

- **The test suite is typechecked.** `tsconfig.test.json` + a `typecheck:test`
  script, wired into `npm test` so CI runs it. It found **63 errors in 13
  files** — every one a test fixture that had quietly drifted from the type it
  claimed to be. The load-bearing one: `NarrativePanel.test.tsx` passed a
  `narrative` prop the component does not have, so React dropped it and the
  test proved only that a wrapper element existed. It now drives the real
  fallback path and asserts the text. Three more tests called
  `onEdgeAdded({ kind: 'loop' })`, which the recorder's own type does not
  allow — loop edges arrive on `onLoopEdgeAdded`. They now use the real event.

- **Recipes — one runnable snippet per part the tables name but no section
  showed:** `collapseTraceGraph`, `filterGraphForDrill`, `sliceOverlay`, the
  narrative-sync trio, `themeModeVars`, `mergeWritePatch`. Ten lines or fewer
  each, because no example means not documented.

- **`size` / `unstyled` / `className` / `style` on four newer panels** —
  `InspectorPanel`, `DataTracePanel`, `TraceWalkCard`, `InsightPanel`. Their
  older siblings all took these; these four ignored them, so an app themed
  through `unstyled` hit four panels that painted anyway. Additive and
  default-off: pass nothing and the render is byte-identical to before (pinned
  by a test per panel).

### Deprecated

Still exported, still tested, removed in the next major. Each one also prints
one line to the dev console the first time it runs — once per process, naming
its replacement, because a JSDoc tag only reaches someone who is already
reading the types.

- **`TimeTravelDebugger`.** It owns its cursor: the scrubber index is local
  state with no `selectedIndex` / `onIndexChange`, so nothing outside it can
  move the time position or read it. That is why no shipped surface in this
  library uses it, and why it duplicates `SnapshotPanel` feature-for-feature
  without being composable with anything. Use `SnapshotPanel`,
  `ExplainableShell`, or `footprint-viewer`.

- **`useSubflowNavigation` + `SubflowBreadcrumb`** — the legacy drill pair. The
  hook keys the drill by the child chart's LOCAL `subflowId`, which is not
  unique: mount the same chart twice and both mounts report the same key, so a
  filter keyed on it shows the other mount's stages — or nothing. Its
  `currentGraph` also never swaps to the child's graph, so the chart never
  actually narrows. The modern drill is `<TracedFlow currentSubflowId>` +
  `filterGraphForDrill` / `buildSubflowBreadcrumb`, keyed by the mount NODE'S
  id, which is unique by construction.

### Honesty notes

- **`CompactTimeline` stays.** It looked like a duplicate of the documented
  `CompactTimelinePanel` and is not: the first is the controlled primitive
  (`snapshots` + `selectedIndex`, works anywhere — it is what
  `ExplainableShell` puts in its footer), the second is the provider-wired
  surface that renders it and takes no data props at all. Both are documented
  now, with the sentence that tells them apart.

- **The docs gate checks tables, not prose.** A name a reader can only find by
  reading every paragraph is not a reference, so a mention in body text does
  not satisfy it.

- **Deprecated does not mean broken.** Nothing was removed, no behaviour
  changed, and the deprecated exports keep their tests. The dev notice is a
  console line, never a thrown error, and production builds print nothing.

## [0.37.0] - 2026-08-19

A retried stage now shows it on the chart, not just in the story.

0.36.0 gave `retry` its own narrative badge, and the golden fixture that came
with it recorded a real 3-attempt run. Reading that fixture back exposed the
other half of the same gap: the chart's three recorders never listened for
`onStageRetry` at all. So the story said "attempt 2 of 3 at FetchQuote failed"
while the flowchart drew FetchQuote exactly like a stage that sailed through
first time — the one place you look to see *where* something went wrong was the
one place that didn't say.

### Added

- **An attempt chip on the flowchart.** A stage that ran more than once wears a
  small amber `↺ ×3` beside it — the same arrow and the same warning weight the
  narrative uses, so the two surfaces agree on sight. It sits ALONGSIDE the
  node's status, never instead of it: a stage that recovered stays green with
  the chip, a stage that exhausted its policy stays red with the chip. Screen
  readers get the whole fact — *"retried, attempt 3 of 3 succeeded"*.

- **The runtime overlay learns attempts.** `createTraceRuntimeOverlay` now
  listens to `onStageRetry` and carries `RuntimeOverlay.retryAttempts`
  (runtimeStageId → attempts made). `sliceOverlay` projects it onto the chart's
  node ids for the current cursor. This is per-NODE state, not a new axis:
  footprintjs runs every attempt under one `runtimeStageId` and commits one
  bundle, so a retried stage is still exactly one stop on your rail — pinned by
  a test, because that is the invariant a badge is most likely to break.

- **Replays get the badge too.** `overlayFromSnapshot(snapshot, {
  narrativeEntries })` rebuilds the same attempt facts from a recording. It
  needs the narrative because a failed attempt discards its writes, so the
  commit log genuinely cannot know a stage was tried three times — omit the
  narrative and attempts are absent, never guessed. `<ExplainableShell>`,
  `<ExplainableView>` and `<TraceViewer>` pass it for you. A golden test proves
  the live overlay and the rebuilt one produce identical attempt facts, down to
  the projection the chart paints from.

- **The other two translators learn it as well.** `NodeView.executions[].attempts`
  / `maxAttempts` plus a derived `retriedExecutionCount`, and
  `CommitView.attempts` — so a commit inspector can finally say *which* attempt
  produced the values it is showing.

- **A demo you can see it in.** `demo/generate-retry-run.ts` records a real
  flaky-fetch run (fails twice, succeeds on the third) next to a stage that
  declares a policy it never needs, and the demo gallery renders it.

### Honesty notes

- **A declared policy that never fires shows nothing.** Declared is not the same
  as happened. The chart paints only from runtime retry events — never from
  `spec.retryAttempts` on the structure event, which footprintjs stamps for the
  option form but not for the `.retry()` modifier, and which is therefore a
  lower bound on which stages *could* retry.

- **`×1` never renders.** One attempt is the silent default; a chip on every
  node would be noise, not truth.

## [0.36.0] - 2026-08-19

A packaging audit flagged that the narrative badges didn't know about
footprintjs's `retry`. They do — that landed in 0.32.0. What the audit found by
pointing at it was the same bug still live for three other kinds: `pause`,
`resume` and `emit` had been in the entry union, and in real engine output, the
whole time, and every one of them rendered with the generic step badge. A
paused run announced itself to a screen reader as "Data operation".

The reason the map could drift is now gone, and the retry story is pinned
against a real engine run instead of hand-built entries.

### Fixed

- **`pause`, `resume` and `emit` have their own badges.** `‖ Paused`,
  `▷ Resumed`, `◈ Emitted event` — each with the icon you see and the label a
  screen reader hears. Before, all three fell through to `· Data operation`.

- **The badge map can no longer go stale.** It was keyed by `string`, so a kind
  added to the union without a badge was invisible to the compiler; it is now
  keyed by `NarrativeEntry["type"]`, which makes the same omission a build
  error. The runtime fallback stays for a kind from a NEWER footprintjs than
  this release compiles against — that entry renders with the neutral step
  badge rather than vanishing, and there is a test that says so.

### Added

- **A golden fixture recorded from a real retry.** `retry-attempts` — a flaky
  fetch with a 3-attempt policy that fails twice and then succeeds, followed by
  a stage whose declared policy never fires. Generated by running the engine,
  like every other fixture, and it pins what a retried stage actually looks
  like downstream: two `retry` entries carrying "attempt 1 of 3" / "attempt 2
  of 3", both nested at depth 1, ONE `runtimeStageId` and ONE commit bundle
  across all three attempts — so a retried stage never multiplies the
  time-travel cursor — and the surviving attempt's write (3) in memory, not the
  discarded ones.

- **The fixture generator captures `onStageRetry`.** Retry is the one flow
  event that fires DURING a stage rather than at its boundary, so the fixture
  now carries the real interleaving (both retries before the stage's own
  `onStageExecuted`, and no `onError` at all — a stage that recovered did not
  fail).

- **The narrative kinds are documented.** A table of all thirteen with their
  icon, label and meaning, plus the `data-type` attribute that lets unstyled
  mode reach any of them by selector. Previously a reader could not discover
  from the docs that `retry` existed.

### Changed

- **footprintjs devDependency 9.5.0 → 9.15.1** (generator-only; the published
  library still has no footprintjs dependency). All four existing fixtures were
  re-recorded on the new engine and every golden output snapshot was unchanged
  — the only fixture drift is additive fields the engine gained meanwhile
  (`parentRuntimeStageId`, `loopIteration`).

### Honest note

An asymmetry upstream, pinned by a test so nothing here gets built on the wrong
half of it: a structure event carries `spec.retryAttempts` when the policy is
declared as a stage OPTION, but NOT when it arrives via the `.retry()`
modifier, because the modifier is chained after the stage has already been
added and the event has already fired. Structure events are a lower bound on
which stages can retry; the built spec is the full answer. Any future
"this stage can retry" badge on the chart must read the spec.

## [0.35.0] - 2026-08-19

An audit read every documented prop and then went looking for the code that
honours it. Eleven times it wasn't there. The through-line: a knob that reads
as wired and is not — a tab you can click that renders nothing, a prop the
component never destructures, a default that quietly disagrees with the panel
composed beside it. Nothing here is a new feature; everything here is the
library finally doing what it already said it does.

Every fix below carries a regression test that was watched go red with the fix
reverted in place.

### Fixed

- **Unstyled mode shows the whole surface again.** `unstyled` listed Result,
  Memory, Narrative and every recorder view along the top, but only Result
  actually drew anything — the flowchart-plus-memory-plus-story view lived
  behind a tab id that appeared in no list, so it was unreachable, and
  clicking Memory or Narrative gave you a blank panel. All the tabs render
  now, the whole-surface view is a listed tab of its own ("Explainable"), and
  the same one implementation paints every tab in both modes. Unstyled means
  the same content with no styling; that is the whole contract.

- **`panelLabels` renames the panels on desktop, not just on mobile.** The
  labels were computed from your prop and then thrown away by the desktop
  layout, which had "Topology", "Details" and "Timeline" written into it by
  hand. The README's own hero example passes this prop, so the first thing a
  reader copied was the thing that didn't work. All three now follow what you
  pass, at every width.

- **The Result view is reachable on a desktop-width shell.** The tabbed
  details panel only renders below 640px, and the right-hand panel filtered
  Result out of its list — so on any normal screen `resultData`, `logs` and
  `hideConsole` did nothing whatsoever. Result is now a third mode on the
  right panel's own toggle, beside Insights and Inspector. It stays out of
  the Insights list on purpose: an Insight comes from a recorder, and putting
  Result there would have pushed the story off the opening screen.

- **`filterGraphForDrill` honours the legacy drill key it documents.** Passing
  a subflow's bare local id — the form the docblock promises and
  `findMountNode` has always resolved — returned an EMPTY chart on any graph
  this library's own recorder produced, because the scope was never mapped
  through the mount node whose id the children actually carry. It now maps
  through. A local id can name more than one mount, so the rule is first mount
  wins, which is exactly why the unique mount-node id is still the preferred
  key.

- **A finished run looks finished.** `sliceOverlay` documents that an index at
  or past the end of the execution order means "everything done, nothing
  active", but it clamped to the last step instead — so a completed run went
  on painting its final stage as the one still running. The documented
  behaviour is now the real one.

- **A node's data reaches your renderer whole.** Swap in your own stage
  renderer via `nodeTypes` and read your own fields off `data` — that is the
  documented extension point, and both charts broke it the same way. They
  rebuilt `data` from a fixed list of the fields the bundled `<StageNode>`
  happens to read, dropping your custom fields on the floor along with the
  recorder's own metadata (`isStreaming`, `isPausable`, `branchIds`,
  `defaultBranch`, `prevIds`, `nextIds`, `subflowOf`). Everything now passes
  through; the run status the chart derives still wins over anything the
  source data carried.

- **A subflow entered twice appears twice in the story.** `<StoryNarrative>`
  decided "entering" versus "exiting" with a toggle keyed on the subflow's
  stable id: the first marker was the entry and every later one an exit. So a
  subflow inside a loop — or simply the same child chart mounted twice —
  showed its first entry and then vanished from the story for good. The
  entries have carried a `direction` field all along (the Narrative panel
  next door already reads it); the Story reads it now too.

- **A fork after an earlier fork keeps its heading and its number.** The
  tracker that tells one fan-out from the next was only ever advanced by the
  fork branch itself, so after the first fork it read "fork" forever, and the
  next fork in the run — however far away, whatever ran in between — was
  numbered as a continuation of the first and lost its heading. Anything
  between two forks exposed it.

  The reason this stayed hidden is worth naming: its test file had a COPY of
  the numbering algorithm pasted into it and asserted against the copy. The
  copy had drifted so far that it was checking headings the shipped component
  stopped producing several releases ago, and stayed green throughout. It has
  been deleted and replaced with tests that render the real component.

- **Deleted keys stay deleted in the memory view.** `<MemoryInspector>` built
  its state by merging every earlier step's memory on top of each other — an
  operation that can only ever add keys back. A key the run deleted came back
  to life, and did so directly beside a `<ScopeDiff>` reporting that same key
  "removed" in the very same panel. Each snapshot's memory is already the
  accumulated state after that stage, deletions included, so the view simply
  reads it.

  BEHAVIOUR CHANGE if you hand-build snapshots: `StageSnapshot.memory` has
  always been documented as "accumulated memory state after this stage ran",
  and every adapter in this library produces exactly that — but the old
  MemoryInspector prop doc said "will accumulate up to selectedIndex", so a
  hand-fed array of per-stage DELTAS used to display merged. It no longer
  does: pass each snapshot's full accumulated state, as the type has always
  said.

- **`<SnapshotPanel>`'s scrub buttons show arrows.** They were written as
  `label="\u25C0"` inside a JSX attribute, which is not an escape sequence —
  so the six characters `\u25C0` printed where an arrow belonged. They are
  real arrows now, styled to match the transport buttons on
  `<TimeTravelControls>`, and each one finally names itself for a screen
  reader instead of being an unlabelled triangle.

- **`excludeKeys` on `<StageDetailPanel>` does something.** The prop was
  declared and documented and `DEFAULT_EXCLUDED_KEYS` was exported beside it,
  but the component never read either — passing a set changed nothing on
  screen. Excluded keys now disappear from the memory ledger AND from the
  change list, so a hidden key cannot reappear as an ADD/UPD/DEL row.
  `DEFAULT_EXCLUDED_KEYS` (empty — this library has no reserved keys to hide
  on your behalf) is now importable from the package root, right beside
  `StageDetailPanel` itself, so you can extend it rather than guess at it.

- **The pending dots in the shell's timeline footer are visible.**
  `<CompactTimeline>` mixed its faded colours by gluing a hex alpha suffix
  onto a theme token — `var(--fp-text-muted, #64748b)40` — which is not a
  colour any browser parses. The unvisited dots and the line joining them
  simply didn't render. They are mixed with `color-mix` now, like everything
  else in the library.

- **Flipping `unstyled` between renders no longer crashes.** One memo (the
  shell's theme variables) still ran below unstyled mode's early return, so a
  shell that switched from unstyled to styled (or back) between renders
  changed its own hook count and React threw. Every hook now runs above the
  early return, and a regression test renders the flip in both directions.

### Deprecated

- **`ExplainableShell`'s `tabs` prop.** It has never had any effect: it was
  destructured with a default and then shadowed by a local variable of the
  same name. It now warns in dev and is gone from the README. It is not being
  wired, because there is no safe way to: its documented default
  `["result", "explainable"]` names a view that is not a styled-shell tab at
  all, so honouring the list literally would cut every existing shell down to
  a lone Result tab. Use `hideTabs` to drop tabs by id and `defaultTab` to
  choose which one opens first.

### Changed

- **`defaultTokens` warns you not to feed it back in.** Every value in it is
  already a `var(--fp-…, fallback)` reference, so passing the object to
  `<FootprintTheme tokens={...}>` emits self-referential declarations like
  `--fp-accent: var(--fp-accent, #6366f1)` that resolve to nothing and blank
  out the colours they were meant to set. The JSDoc now says so and points at
  `rawDefaults` and the presets. (The full fix is a later round; the warning
  stops the foot-gun today.)

- **`<CompactTimeline>` takes a `label`**, so the shell's desktop timeline
  footer can carry `panelLabels.timeline` like the mobile pill already did.
  Defaults to "Timeline".

## [0.34.0] - 2026-08-19

Three arcs, all about the chart telling you where you are. A bare
`npm install` of this package also stops crashing (see the last Fixed entry —
it had been broken on every published version since at least 0.29.0).

### Added

- **The chart shows WHERE YOU ARE.** The current stage lights with a NOW
  badge, the executed path colors in with per-pass step numbers, and when the
  cursor is on a stage inside a subflow, the mount node lights for it
  (`aggregateMountStatus` walks to the nearest VISIBLE ancestor). A cursor is
  never dead: if the current node is hidden by a collapse, the edge that
  contracted through it takes the active color instead.
- **`collapseTraceGraph(graph, hide)` + `<TracedFlow collapseNode>`** — hide
  nodes honestly. Matched nodes (and their drill internals) are removed and
  edges contract through them — chains fully, loop-kind preserved, no
  self-loops — and the result names `hiddenNodeIds` so the caller can say
  "N steps hidden" instead of pretending they never ran. Contracted edges
  carry `data.via` (the hidden node ids they stand in for), which is what
  lets a collapsed cursor light its edge.
- **`TraceRuntimeOverlayHandle.seed(overlay)`** — adopt a post-hoc overlay
  (from `overlayFromSnapshot`) into the live handle. This is the missing
  piece for REPLAYED recordings: a replay never traverses, so the live
  recorder never hears anything and the chart could not light — seeding from
  the commit log gives replays the same lit chart a live run gets.
- **A packaging gate that loads the BUILT entries** —
  `test/packaging/entry-imports.test.ts` fails if any built bundle imports a
  package the manifest does not declare. Written for the bug fixed below, so
  it cannot come back.

### Fixed

- **`npm install footprint-explainable-ui` alone no longer crashes at first
  import.** The root bundle statically imports `@xyflow/react` (7 sites,
  through the shell), but the manifest declared NO version range for it — it
  sat only in `peerDependenciesMeta` as "optional", and devDependencies do
  not publish. It is now a required peer (`^12.0.0`), which npm 7+ installs
  for you. Every real consumer already had xyflow through another path,
  which is exactly why nobody saw it.

### The drill fix, in the same release


One bug, reported as "clicking a subflow in the Topology panel doesn't show the
subflow's chart". Two causes, both about IDENTITY: the drill was keyed by a name
that isn't unique, and it was stored in two places that were never wired
together.

### Fixed

- **Every way into a subflow now drills the same way.** `<ExplainableShell>`
  owns ONE drill state and hands it to the chart as `currentSubflowId`. Before,
  `<TracedFlow>` kept a second, private drill state: a click in the Topology
  tree moved the breadcrumb, the story and the timeline while the chart went on
  showing the level above. The tree also drilled by a subflow's LABEL — two
  mounts of the same child chart read the same, so it could land on the wrong
  one — and it could only ever drill one level. It now drills by mount id,
  through the ancestors, so a nested subflow is one click away from the root.
- **A subflow mounted twice drills into the mount you clicked.** The drill was
  keyed by `data.subflowId` — the child chart's own LOCAL id, which repeats
  across mounts. Drilling the nested `Pipeline › Prepare` showed the top-level
  `Prepare`'s stages, and with no top-level twin to borrow from it showed an
  empty chart. Drills are keyed by the mount NODE id now (unique), and
  `filterGraphForDrill` resolves it to whichever `subflowOf` spelling the graph
  in hand uses. Mount status lighting (`aggregateMountStatus`) was matching
  members the same wrong way and is fixed with it.
- **The chart breadcrumb names the whole path.** `Chart › Pipeline › Prepare`
  instead of `Chart › Prepare`, and clicking an ancestor steps back one level
  rather than all the way out. The shell follows the chart's breadcrumb now,
  including back to the top.
- **You can drill more than one level deep into the DATA.** The drilled level's
  snapshots carried no `subflowResult` for the subflows mounted inside them, so
  a second drill silently did nothing. `subflowResultToSnapshots` takes the
  run's `subflowResults` map as a third argument and threads it down.
- **The drilled Story shows the level you are on.** It hid every entry that
  belongs to a subflow — which, in a drilled view, is all of them.
  `<StoryNarrative scopeSubflowId>` (forwarded by `<NarrativePanel>`) names the
  level being viewed: its own stages show, the subflows nested inside it stay
  behind their mounts.

### Added

- **`<TracedFlow currentSubflowId>`** — an optional CONTROLLED drill scope, to
  pair with `onSubflowChange`. A host that also drills from elsewhere (a tree, a
  breadcrumb, a deep-link) owns the value and the chart renders it. Omit it and
  the chart keeps drilling on its own, exactly as before.
- **`renderFlowchart` receives `currentSubflowId` + `onSubflowChange`** — a
  custom chart can follow the shell's drill and move it.
- **`SubflowTreeEntry.nodeId`**, passed as the third argument to
  `onNodeSelect(name, isSubflow, nodeId)` — the unambiguous drill key.
- **`demo/generate-subflow-run.ts`** — a real footprintjs run that mounts the
  same child chart at two depths, rendered by the shell in the demo. The demo
  had no shell chart with subflows at all, which is why this shipped.

## [0.31.0] - 2026-07-28

Fixes found while a live demo drove this library from frozen recordings instead
of a live executor, then an audit of why hooking up the DATA and the THEME never
worked on the first try. The theme through-line: every default here is dark, and
one word now fixes that on every component. The data through-line: **a recording
is three things — `snapshot`, `structure`, `events` — and only `structure` can
draw the chart.** Nothing invents a missing piece; every surface that cannot be
drawn now names the ingredient it wanted.

### Added

- **`graphFromStructure(buildTimeStructure)`** — the chart, rebuilt from a saved
  `chart.buildTimeStructure`. The post-hoc twin of
  `createTraceStructureRecorder`: same node ids, same edges, same order, so
  either overlay lights the right boxes. Until now the ONLY spec→graph adapter
  in the ecosystem was lens's `structureGraphFromSpec`, which imports
  `agentfootprint` — a plain footprintjs consumer had to install an agent
  framework to draw a saved pipeline run. Exported from both entry points.
  Verified against the real engine: for linear, decider, selector-convergence,
  subflow and loop charts the rebuilt graph is deep-equal to the one the live
  recorder collected, except for a decider's `defaultBranch` — the one field
  footprintjs does not serialize, so it is omitted rather than guessed.
- **The one-word theme switch on the components you mount alone** —
  `theme="light" | "dark"` on `<TraceViewer>`, `<SnapshotPanel>`,
  `<GanttTimeline>` and `<TracedFlow>`, matching
  `<ExplainableShell traceTheme={{ mode }}>`. It stamps a full preset as
  `--fp-*` variables on that component's own root. Omitting it renders exactly
  as before.
- **`examples/replay-a-recording/`** — a runnable example that records a real
  footprintjs run (`npm run example:record`) and renders it from disk
  (`npm run example:replay`). Its source imports the library BY NAME, so it is
  copy-pasteable, and `test/integration/replayExample.test.tsx` mounts it
  against the committed recording so it cannot drift.

- **`overlayFromSnapshot(snapshot)`** — rebuilds the chart's time-travel
  overlay from a recorded `getSnapshot()`, so replaying a recording colours
  the flowchart exactly like the live run did. Until now the only source of a
  `RuntimeOverlay` was a live `createTraceRuntimeOverlay` attach, which left
  every replayed chart grey. It derives from `snapshot.commitLog` (dedupe by
  `runtimeStageId`, keep first — bundles arrive in execution order), and is
  honest about what a commit log does not carry: `timestampMs` is 0 (a
  display-only field nothing reads), `errors` is empty, `running` is false,
  and subflow internals are absent where the engine isolated their commits.
  Exported from both entry points; verified against the golden fixtures —
  on flat runs it is byte-equal to the live recorder's overlay, and on all
  four it lines up with the shell's rail step for step.
- **`narrativeFromSnapshot(snapshot)`** — reads the narrative a recording
  carries in `snapshot.recorders`. `<ExplainableShell>` and
  `toVisualizationSnapshots` now use it automatically when no
  `narrativeEntries` are supplied, so a replayed run tells its real story
  instead of degrading to "X executed. Wrote: y". The `narrativeEntries`
  prop still wins, and the recorder feeding the Story panel is no longer
  ALSO rendered as a raw data tab. Detection is by entry shape, not by
  recorder name.

### Fixed

- **Theme tokens that no preset emitted.** `--fp-accent` (12 read sites),
  `--fp-accent-bg`, `--fp-bg` (the Insight panel body, which fell back to a
  hard-coded `#1a1b26`), `--fp-success`, `--fp-tracing` and
  `--fp-bg-elevated` were read by components but never written by
  `tokensToCSSVars` — so `traceTheme={{ mode: 'light' }}` could not fully
  re-theme the library's own shell. All are now `ThemeTokens` roles carried
  by every preset (the node-state roles too), with `--fp-accent` defaulting
  to `primary` and `--fp-success` emitted alongside `--fp-color-success`.
  Fallback chains are untouched, so unthemed consumers render identically.
  A new grep-driven test fails when a component reads a token no preset
  emits.
- **`<GanttTimeline>` on a run nothing timed.** A snapshot recorded without
  a metrics recorder has all-zero durations; the chart drew every bar at the
  invisible 1% minimum against a fabricated 1ms axis and printed "0ms" on
  every row — it read as broken rather than unmeasured. With all durations
  zero it now renders equal-width sequence bars (order is real, duration is
  not), shows "—" per row, and replaces the axis with one plain note. Any
  non-zero duration keeps today's rendering byte-identical. Durations are
  never invented.
- **`createTraceStructureRecorder` dropped out-of-order subflow mounts.**
  `onSubflowMounted` arriving before its mount node's `onStageAdded` used to
  warn and discard the metadata, silently downgrading a subflow to a plain
  stage (no drill target, no subflow styling). The patch is now buffered and
  applied when the node arrives, and the subflow's inner structure — which
  never needed the mount node — materializes immediately. `reset()` clears
  the buffer.
- **`<ExplainableShell>` drew a grey chart when it had everything it needed.**
  `runtimeSnapshot` + `traceGraph` with no `runtimeOverlay` painted every node
  in its base colour — the run's execution order was sitting in the snapshot's
  own commit log the whole time. The overlay is now DERIVED when the prop is
  absent, so the failure is impossible rather than documented. An explicit
  overlay still wins; for a deliberately uncoloured chart pass an empty one.
- **A missing `traceGraph` is now stated, not hidden.** Handed run data with no
  graph, the shell omitted the entire chart region in silence — no note, no
  console line, which reads as "this library doesn't draw charts". It now warns
  once in dev and shows one note where the chart would be, naming both ways to
  get a graph (live `createTraceStructureRecorder`, or `graphFromStructure` on
  a saved structure).
- **`<ExplainableShell>` with nothing to show renders a diagnosis.** Zero stages
  used to render the full three-panel chrome with empty rows. There are three
  different problems there and it now names which: nothing was passed, the
  snapshot could not be read (with the reason), or the run has no stages.
  A snapshot with no `executionTree` is now an empty run rather than a crash.
- **`<TraceViewer>` named a producer that does not exist, dropped the chart, and
  failed to nothing.** It cited `agentfootprint.exportTrace()` five times (no
  such API), accepted a `spec` prop and ignored it, never passed `traceGraph` or
  `runtimeOverlay` to the shell — so a valid trace rendered ZERO chart nodes —
  and rendered `fallback ?? null` when the adapter threw or yielded no rows. It
  now takes a `Recording` (`{ snapshot, structure, events }` — the same shape
  `agentfootprint-lens`' `observeRecording` reads, so one saved file drives both
  viewers), derives the graph and the overlay itself, and reports every failure
  through `onError` with a typed reason, including the two that used to be
  silent: `unreadable-snapshot` and `no-stages`.
- **The Gantt reported a loop's passes as one summed number.** Per-stage
  timings were keyed by stage NAME and summed across executions, so a
  3-iteration loop at 10ms per pass showed 30ms on all three rows — three fast
  passes rendered as three slow ones. They are now keyed by `runtimeStageId`,
  which is what the recorder's own data was keyed by all along. The legacy
  per-name aggregate shape still reads as before.
- **A renamed timing recorder silently killed every duration.** Detection was
  `rec.name === 'Metrics'`; a rename or a custom timing recorder dropped all
  durations and pushed the Gantt into its "no timing recorded" path while the
  data sat in the snapshot. Detection is now by SHAPE — any recorder publishing
  per-step `duration` feeds the timeline — the same rule the narrative reader
  already used.
- **`useDarkModeTokens` crashed on the server and never matched `.dark`.** It
  read `document` inside a `useState` initializer (a hard crash in Next.js), and
  its `selector` option was documented as a CSS selector but used as a class
  name via `classList.contains`, so `.dark` and `[data-theme=dark]` silently
  never matched. It is now server-safe (light on the server, corrected on
  mount), the option is `darkClass` (the old `selector` still reads), and BOTH
  spellings work — bare class name or any CSS selector.
- **The three diff badges were the last unthemeable colours.** `ADD` / `UPD` /
  `DEL` in `<StageDetailPanel>` were hard-coded green/amber/red in a panel a
  light theme otherwise re-themes completely. They now paint from
  `theme.success` / `warning` / `error`, with the washes mixed from the same
  role. Same for the commit-chain selection wash and the trace card's fork
  marker; the four ingredient-chip hues became `--fp-chip-1..4`.
- **The insights empty state named no recorder.** "Attach recorders to see data"
  is true and useless. It now lists the four ingredients with the call and the
  import that produces each: `narrative()` → Story, `metrics()` → Performance,
  `QualityRecorder` → Quality, agentfootprint's `costRecorder()` → Cost.
- **A commit bundle without `trace` no longer white-screens the shell.** The
  Data Trace walk assumed every bundle carries one; a hand-assembled or older
  recording crashed the whole panel. A bundle with no trace wrote nothing
  traceable, which is what it now reports.

### Changed

- **`<TraceViewer>`'s API.** `trace` → `recording` (the old prop name still
  reads), `AgentfootprintTrace` → `Recording`, and `TraceParseError` gains
  `missing-snapshot`, `unreadable-snapshot` and `no-stages` while losing
  `missing-version` — `schemaVersion` is now optional and only refused when it
  is present and not 1. The producer the old shape was validating for never
  existed.

### Documentation

- **The README's ExplainableShell props table matched neither the props nor
  reality.** `snapshots` was marked required (it is optional), `runtimeSnapshot`
  — the entire replay entry point — was absent, as were `traceTheme`,
  `recorderViews`, `hideTabs`, `defaultTab`, `hideConsole` and `showStageId`,
  and it still listed a `narrative: string[]` row for a prop that was removed.
  Rewritten from the source.
- **Theming leads with the reason.** The section now opens with "every default
  in this library is dark" and gives three fixes smallest-first — the one-word
  `theme` prop, `useDarkModeTokens` (documented for the first time, including
  the SSR behaviour and both switch spellings), then raw `--fp-*`.
- **Quick Start captures the chart.** Step 1 now attaches
  `createTraceStructureRecorder` at BUILD time, because that is the ingredient
  no snapshot carries, and step 3 spells out the three fields of a recording.
  The Flowchart section documented two exports that do not exist
  (`TracedFlowchartView`, `specToReactFlow`) — replaced with `TracedFlow` and a
  table of where a graph comes from.

## [0.30.0] - 2026-07-03

### Added

- **Trace ANY variable** — the Data Trace tab gains a second entry block: a
  search over every key the run ever wrote (max 12 shown, type to filter).
  A key not yet written at the cursor gets the honest "not written yet"
  card; never-written gets its card — no special cases.
- **The fork chooser** — at a stop made from 2+ followable ingredients the
  walk-back control becomes "⑂ choose cause…" and PROMPTS: follow one
  ingredient (chips) or "visit all, oldest cause last (time order)" — the
  classic behavior. The chooser closes on any cursor move; run-input
  termini don't count as a choice (nothing to follow); at the walk's
  earliest stop the time-order option is honestly disabled.
- **`--fp-tracing`** — one theme token (default #0d9488 teal) recolors ALL
  tracing chrome (badge, rail border, stops, walk buttons, chooser) so the
  tracing rail is unmistakably not normal time-travel. Normal mode never
  reads it. `TracingRail` gains `forkCount`/`onForkPrompt`; `TraceWalkCard`
  gains `forkChooserOpen`/`onContinueTimeOrder`/`canContinueTimeOrder`.
- Built by an implementer agent against a locked spec, adversarially
  reviewed (ship verdict; all should-fixes applied), browser-verified —
  demo/fork-chooser-verified.png.

## [0.29.0] - 2026-07-02

### Added

- **Same-Rail Rewind — steerable backtracking on the existing time slider.**
  In the Inspector's Data Trace tab, "Trace a value" chips start a tracing
  session: the rail's slice members become landable STOPS (everything else
  fades to unlandable ticks), the buttons become "◀ earlier cause / toward
  result ▶", and the ONE cursor walks the value's causes newest-first.
  Licensed by the data model: every dependency commits strictly earlier than
  the value it feeds, so the backward slice is a sub-sequence of the
  timeline — reverse commit order is a valid topological order, and one
  monotone button visits BOTH parents of a fork with no branch-choosing UI.
  - `buildTraceWalk` / `formatTraceWalk`
    (`ExplainableShell/_internal/traceWalk.ts`): variable-anchored backward
    slice with per-stop ingredients, loop pass numbers, run-input termini,
    truncation + reads-honesty flags, and TWO truthful absence sentences
    ('never-written' vs 'not-yet-written' — a cutoff artifact is not
    "never"). Following an ingredient IS re-anchoring (same function,
    `beforeCommitIdx`) — no traversal modes.
  - `<TimeTravelControls tracing>`: the tracing rail (mode header, stop
    ticks, direction-honest buttons, Escape/Done exit — cursor stays put).
  - `<TraceWalkCard>`: the "WHY THIS VALUE" stop card — headline with value
    preview, junction-local colored ingredient chips (forks show ⑂),
    itinerary, honesty footer, and **[Copy story]** emitting
    `formatTraceWalk`'s exact string (the LLM-parity artifact).
  - `ExplainableShell` orchestrates: entry jumps the cursor to the anchor
    (the one visible jump), the chart's dependency cone follows the walk
    (a via-filter narrows it), drilling into a subflow exits tracing
    (root-rail-only, honestly). `InspectorPanel` gains a controlled `tab`
    prop + `traceContent` slot.
  - Browser-verified live (demo/tracing-verified.png).

## [0.28.0] - 2026-07-02

### Added

- **The dependency CONE — the backward slice painted on the chart.**
  `TracedFlow` gains `sliceCone?: ReadonlyMap<string, number>` (chart node id
  → BFS depth): members re-light with a transition-delay staggered by depth —
  causality visibly walks BACKWARDS across the chart — while everything
  outside the cone (and its edges) dims. `ExplainableShell` wires it
  automatically: open Inspector → Data Trace and the chart shows exactly the
  frames the tab lists (one slice, three consumers — tab, honesty note, cone
  — they cannot disagree). Leaves the scrub overlay's visited/current story
  untouched: the cone paints only while the Data Trace tab is open.
  Verified live via Playwright on the demo (the chronological-neighbor stage
  correctly dims at opacity 0.22 while the causal chain stays lit, staggered
  0/90/180ms by depth).
- **Demo: a real generated run** (`demo/generate-run.ts` → `sample-run.json`,
  never hand-authored) rendering the full `ExplainableShell` — fan-in shaped
  so the cone is demonstrably different from "the steps before it".
- `renderFlowchart` custom renderers receive an optional `sliceCone` arg
  (ignore it and nothing changes).

## [0.27.0] - 2026-07-02

### Fixed

- **The Data Trace tab now shows the REAL backward slice.** The previous
  implementation walked the commit log linearly backwards (`idx--`) and
  labeled each hop with the commit's own first written path — chronology
  dressed as causality; on any fan-in it blamed the wrong stage (its own
  header comment claimed `causalChain()` was used — it wasn't). Replaced with
  a true read→write BFS mirroring footprintjs' `causalChain` thin-slice walk
  (`ExplainableShell/_internal/dataTrace.ts`), fed by the snapshot's
  `executionTree` reads + `commitLog` writes. eui stays footprintjs-import-free
  (the mirror consumes stable snapshot shapes only; stage-level attribution —
  the safe ceiling).

### Added

- **Honesty note on `DataTracePanel`** (optional `note` prop, plumbed through
  `InspectorPanel`): when the snapshot carries no read tracking
  (`readTracking: 'off'`), the tab says "⚠ reads were not recorded —
  dependencies are unknowable, not absent" instead of rendering a single
  frame that reads as independence.

## [0.26.2] - 2026-06-30

### Fixed

- **Custom node renderers + subflow breadcrumb now follow dark/light.**
  `SlotPillNode` (context slots), `GroupContainerNode` (subflow boxes), and
  `SubflowBreadcrumbBar` read their colours from eui's raw dark defaults
  (`rawDefaults.colors`) plus hardcoded `rgba()` fills — so they ignored the
  `--fp-*` theme entirely and rendered dark in light mode (a lit slot pill drew
  near-white text on a near-transparent fill → invisible). They now theme through
  the CSS-var tokens (`theme.textPrimary`/`bgSecondary`/`primary`/`nodeVisited`/
  `border`, with `color-mix` tints), so the whole flowchart chrome tracks the
  consumer's dark/light like the built-in `StageNode` already did. No API change.

## [0.26.1] - 2026-07-01

### Added

- **`traceTheme` prop on `<ExplainableShell>`** — the footprintjs-level
  **two-colour** Trace theme: `{ mode?: 'dark' | 'light'; visited?; current? }`.
  `visited` colours executed nodes, `current` the cursor node; `mode` picks the
  neutral base (unvisited / edges), and the flowchart background is transparent
  so it inherits your container (dark/light "just works"). Maps internally to
  `TracedFlow`'s `done`/`active`/`default`, keeping the Trace's plain 2-colour
  scheme distinct from the agent-semantic 3-colour theme on `<Lens>`. New
  `TraceTheme` type exported.

## [0.26.0] - 2026-06-30

### Changed (BREAKING)

- **Removed the `spec` prop from `<ExplainableShell>`.** The chart renders from
  `traceGraph` + `runtimeOverlay` (both eui-owned types), and subflow drill-down
  resolves from the recorded `subflowResult`. `spec` was no longer load-bearing
  for rendering and was the source of a silent-blank footgun: passing a
  footprintjs `FlowChart` into `spec: SpecNode` typechecked (because `SpecNode`
  is all-optional) but blanked the drilled chart. The legacy spec-walk drill
  resolution (`resolveSubflowLevel` + the `findSubflowSpecNode` / `hasSubflowNodes`
  helpers) is gone.
  - **Migration:** drop `spec={...}`; pass `traceGraph={...} runtimeOverlay={...}`
    (already required for chart rendering). Consumers driving the shell from an
    agentfootprint `Runner` can get the whole typed prop bundle in ONE call:
    `import { explainableShellPropsFromRunner } from 'agentfootprint-lens'` →
    `<ExplainableShell {...explainableShellPropsFromRunner(agent, recorder)} />`.

### Fixed

- **Blank subflow chart on drill-down.** Drilling a subflow via the recorder
  path used to hide the flowchart entirely (the chart was gated on `activeSpec`,
  which a recorder-path drill leaves null) while the slider / story / breadcrumb
  still rescoped. The chart now renders whenever a `traceGraph` is present, so
  drilling shows the subflow's own stages.

## [0.25.5] - 2026-06-24

### Fixed

- **Cursor node text contrast** — the active (cursor) node fills with the amber
  `nodeCursor`, on which white text washes out (the "current step unreadable"
  regression). Active nodes now use dark text; done/error keep white.
- **Main nodes stay their own colour after running** — `done` (green) was
  checked before `hero`, so a visited lead node collapsed to green and the
  indigo `nodeMain` never showed during a completed run (the chart read as
  green + one amber, not three colours). A MAIN/hero node now keeps `nodeMain`
  (indigo) even when visited: cursor (amber) > main (indigo) > visited (green) >
  error > resting.

## [0.25.4] - 2026-06-24

### Added

- **Semantic node-state color roles** — three first-class, themeable tokens a
  runtime overlay maps onto, so the three states read as three distinct things
  instead of all leaning on the generic `primary` accent:
  - `nodeCursor` (`--fp-node-cursor`, default amber `#f59e0b`) — the current /
    scrubbed-to step.
  - `nodeVisited` (`--fp-node-visited`, default green `#22c55e`) — executed up
    to the cursor.
  - `nodeMain` (`--fp-node-main`, default indigo `#6366f1`) — a group's lead
    ("hero") node.
  `StageNode` now colors active → cursor, done → visited, hero → main. Available
  on the `ThemeTokens` API and as CSS vars; override per light/dark for theming.

## [0.25.3] - 2026-06-24

### Fixed

- **Even fan + straight spines through irregular real charts** — two general
  layout passes (both read only graph structure + measured widths; no
  per-chart logic):
  - **Even-fan**: a diamond fork's children are re-spaced to equal center-gaps,
    symmetric around the axis, so the comb reads evenly even when the children
    differ in width (dagre's edge-based packing otherwise hands the wider child
    more room → a lopsided fan). Restricted to true diamonds (children
    reconverge at a common merge) so a divergent fork whose child owns its own
    subtree is never disturbed.
  - **Terminal-fork conform**: a divergent fork on a straight trunk (a decision
    whose branches don't reconverge — e.g. a ReAct `Route` → tool-call/final)
    was left at its branches' span-midpoint, which the spine above need not
    share → the edge into it jogged (~10px on the agent chart). It now aligns
    to its trunk axis and carries its branches along, so the spine stays
    straight and the branches stay centered under it. +4 unit tests.

## [0.25.2] - 2026-06-24

### Fixed

- **Center MERGE nodes too — symmetric diamonds.** `centerForkParents` centered
  the FORK end of a diamond but left the MERGE end at dagre's barycenter. When
  branches have unequal widths (e.g. a wide "System Prompt" slot beside a narrow
  "Tools"), the span-midpoint ≠ barycenter, so the merge — and the whole spine
  below it — drifted off the fork's axis (~49px in the agent chart). A MERGE
  (in-degree ≥ 2, out-degree ≤ 1) is now centered on its parents' span-midpoint,
  mirroring fork centering, and propagates that center DOWN its linear successor
  trunk. Both ends of a diamond now share one vertical axis. Fork-merge nodes
  (in ≥ 2 AND out ≥ 2) stay at the barycenter (ambiguous). +4 unit tests.

### Added

- **Dev guardrail against the raw-layout footgun.** `<TracedFlow>` now dev-warns
  when handed the bare exported `dagreTraceLayout` as its `layout` prop — that
  opts OUT of the measure-then-layout pipeline (content-exact sizing +
  fork/merge centering + straight spines), which is exactly how a consumer can
  silently render stale while pinned to a current eui. Omit `layout` for the
  pipeline. Dev-only (no production cost). +2 component tests.
- **Full-pipeline integration smoke test** (`test/integration/layout-pipeline`)
  — exercises the exact default composition (measure-fed dagre → snap → fork +
  merge centering) and asserts a content-exact symmetric diamond for any
  branch-width skew, so a regression to off-center/estimated output fails CI.

## [0.25.1] - 2026-06-24

### Fixed

- **Measure-then-layout now actually runs — content-exact layout for every chart.**
  The `MeasuredNodeSizes` probe read each node's footprint from `getNodes()`, whose
  nodes report `measured: {0,0}` in `@xyflow/react` v12 — the real measured size lives
  on the internal node in the store's `nodeLookup`. So `onSizes` never fired and the
  whole chart laid out on estimated fallback column widths forever (off-center
  deciders/forks, a jogged decision spine). The probe now reads `.measured` from
  `nodeLookup` via the pure `extractMeasuredFootprints` helper. Decision spine and fork
  fan are provably aligned now (0px) — across the simple charts AND the real 53-node
  agent chart.
- **The probe re-fires on a genuine re-measure, not only on first settle.** `nodeLookup`
  is a Map xyflow mutates in place (stable reference), so subscribing to it by reference
  ran the relayout only once. It now subscribes to the derived, rounded footprint map
  with a `sameFootprints` equality fn, so a later resize (async font/icon load, dynamic
  label) re-runs the layout; rounding gives the measure→stamp→re-measure cycle a fixed
  point.
- **Fork-parent centering no longer drags a merge that sits above a fork.** The trunk
  propagation that keeps the edge into a decider vertical now stops at any merge node
  (in-degree > 1), matching the main centering loop.

### Notes

- Reverted the 0.25.0-era decider fixed-footprint workaround (it treated a symptom of
  the probe bug; deciders use their measured size like every other node). Verified by an
  expert panel against the pinned `@xyflow/react 12.11.1` source. +new unit suites
  (`measuredFootprints`, trunk-propagation + merge-guard cases); full suite 592 passing.
- CI robustness: widened four real-timing performance budgets (30/50ms → 200–300ms) that
  flaked on slower CI runners; a genuine super-linear regression on these sizes would be
  seconds, so the headroom keeps the regression-detection intact.

## [0.25.0] - 2026-06-16

### Fixed

- **Per-iteration subflow drill-down** — `fromRuntimeSnapshot` resolved a node's
  `subflowResult` by `subflowId` (path), so every iteration of a LOOPING subflow rendered
  the LAST iteration's internals (the path key held only the last). It now prefers the
  node's unique `runtimeStageId` (footprintjs ≥ 9.9.0 dual-keys `subflowResults` per
  execution), falling back to `subflowId` for non-looping subflows and older snapshots.
  Each loop iteration now drills into its OWN internals. +2 unit tests.

## [0.24.0] - 2026-06-11

The two real rendering gaps the U2 golden-trace fixtures exposed (documented
as "known real-engine behaviors" under 0.23.0) are now FIXED. The golden
output snapshots changed intentionally — see the regenerated files below.

### Fixed

- **Real deciders/selectors now render as decision nodes.** footprintjs
  fires `onStageAdded` with `type: 'stage'` for decider/selector stages and
  stamps `hasDecider: true` / `hasSelector: true` on the spec instead — so
  `TraceNodeData.isDecider` was FALSE on every real trace (only hand-built
  `type: 'decider'` unit fixtures rendered the diamond). The converter now
  derives `isDecider` from the spec flags in `createTraceStructureRecorder.
  onStageAdded` AND in the subflow-spec walker (`walkSubflowSpecInto`), and
  `onDeciderComplete` additionally marks its node `isDecider` (a sealed
  branch list IS decider-ness) — covering engines that stamp neither flag.
  Hand-built `type: 'decider'` fixtures behave exactly as before.
- **Cumulative-memory view no longer drops sibling fields on deep writes.**
  footprintjs's change-only commit semantics record a deep write
  (`scope.applicant.address.zip = ...`) as a net-change PATCH
  (`{applicant: {address: {zip}}}`), and `StageSnapshot.stageWrites` keeps
  only the last write per key — `toVisualizationSnapshots`' whole-key
  overwrite then erased siblings (`applicant.name`) that the engine's
  `sharedState` correctly holds. The adapter now replays each execution's
  `commitLog` bundles (joined by `runtimeStageId`) with the engine's own
  verb semantics — `set` overwrites with the full value, `merge` deep-merges
  the accumulated delta, `append` concatenates, `delete` removes — so the
  per-stage memory view evolves exactly like engine state. Side effects of
  the higher fidelity (visible in the regenerated goldens): fork-child
  writes appear at their true namespaced location (`runs.<branchId>.<key>`,
  matching `sharedState`) instead of a fabricated top-level key, and a
  subflow mount stage now shows the state its outputMapper committed.
  Snapshots without a usable commitLog (older recordings, subflow
  drill-down histories whose bundles carry empty `runtimeStageId`s) fall
  back to `stageWrites` accumulation, upgraded from whole-key overwrite to
  the new deep merge so cross-stage patches keep siblings too.

### Added

- **`mergeWritePatch(base, patch)`** (exported) — the visualization-side
  deep merge: object-spread per level, patch keys win, base siblings
  survive. **Arrays REPLACE** — a deliberate, documented divergence from
  footprintjs's `deepSmartMerge` union-with-reference-dedup: a memory VIEW
  should show the array a consumer would read at that moment, the dominant
  array-write path (TypedScope copy-on-write push / `$batchArray`) commits
  as a `set` of the full final array anyway, and union-replay of the rare
  merge-verb array delta can fabricate element mixes the display can't
  reconcile. `__writeSummary` / `__readSummary` marker objects (footprintjs
  `writeTracking: 'summary'`) are treated as ATOMIC — passed through, never
  recursed into. Prototype-pollution keys (`__proto__`, `constructor`,
  `prototype`) are skipped on every write path.

### Tests

- Golden semantic invariants extended: real decider/selector nodes carry
  `isDecider: true` + sealed `branchIds`; cumulative memory at the
  deep-write stage retains the sibling field; fork-branch memory mirrors
  the engine's namespaced state. Unit coverage for the spec-flag decider
  derivation (converter + subflow walker) and for `mergeWritePatch` /
  commit-bundle replay (nested patches, trace order, deep delimited paths,
  multi-bundle executions, copy-on-write isolation, markers, fallback).
- **Regenerated golden output snapshots** (fixtures themselves untouched):
  `linear-decider.structure-graph` / `parallel-fork.structure-graph` and
  `linear-decider.node-views` / `parallel-fork.node-views` (the two real
  decision stages flip `isDecider` to `true` — only that field), plus
  `linear-decider.stage-snapshots` (`applicant.name` retained from the
  enrich stage onward), `parallel-fork.stage-snapshots` (branch writes at
  `runs.<branchId>`), `subflow-loop.stage-snapshots` (mount stage shows
  committed `text`/`score`). Layout, overlay, commit-flow, narrative-sync,
  and all pause-resume snapshots are byte-identical.

## [0.23.0] - 2026-06-11

Golden-trace fixtures (backlog U2): the converter/layout/narrative pipeline is
now pinned against REAL footprintjs engine output instead of hand-built mocks.
Test-infrastructure only — no library code changed; published package unchanged.

### Added

- **Golden-trace fixture pipeline.** `scripts/generate-golden-fixtures.mjs`
  records 4 representative charts (linear+decider, subflow+loop, parallel
  fork, pause/resume) through the real engine and serializes the exact
  consumer-facing artifacts (StructureRecorder / FlowRecorder / ScopeRecorder
  event streams in real fire order, post-run snapshot, narrative entries) to
  `test/fixtures/golden/`. Deterministic by construction: charts use no
  wall-clock/random data, engine-volatile fields (`runId`/`pipelineId`,
  timestamps) are normalized, and each chart is generated twice with a
  deep-compare that fails the script on any nondeterminism. A `manifest.json`
  pins the footprintjs version the fixtures were recorded with.
- **Golden tests** (`test/golden/goldenTraces.test.ts`, 34 tests, 28 output
  snapshots) — replay each fixture through `createTraceStructureRecorder`,
  `dagreTraceLayout` (TraceFlow's default layout), `createTraceRuntimeOverlay`,
  `createNodeViewRecorder`, `createCommitFlowRecorder`,
  `toVisualizationSnapshots`, and the `narrativeSync` utilities, then
  snapshot-assert every output. Plus explicit semantic invariants (loop
  executionIndex bumps, subflow path-qualified ids, parallel branch commits,
  pause/resume run boundaries).
- **`npm run fixtures:regen`** — one-command fixture regeneration; output
  snapshots update via `npx vitest run test/golden -u`. Workflow documented in
  the test-file header and README.
- **`footprintjs` exact-pinned devDependency (9.5.0)** — used ONLY by the
  generator. The published library keeps its zero-footprintjs-dependency
  boundary (consumes plain JSON shapes).

### Known real-engine behaviors the goldens pin (pre-existing, not changed here)

- footprintjs fires `onStageAdded` with `type: 'stage'` for decider/selector
  stages (spec carries `hasDecider: true`), so `TraceNodeData.isDecider` is
  `false` on real traces — decider-ness surfaces via `branchIds`/`defaultBranch`
  from `onDeciderComplete`. Hand-built unit fixtures that fabricate
  `type: 'decider'` show `isDecider: true`; real traces do not.
- `toVisualizationSnapshots` builds per-stage cumulative memory by whole-key
  overwrite of `stageWrites`. With footprintjs's change-only commit semantics,
  a deep write (e.g. `scope.applicant.address.zip = ...`) records only the
  change patch, so the stage-memory view replaces the earlier full object and
  drops sibling fields (engine `sharedState` itself is correct).

## [0.22.0]

Time-travel chart polish: a clearer "live step" marker, drill re-fitting, and a
softer loop edge. Additive only.

### Added

- **`StageNode` "NOW" badge** + a stronger glow on the active node, so the live
  step in a running/replayed chart reads at a glance.
- **`useChartAutoRefit` `refitKey` option** — re-fits the view when the key
  changes (e.g. drilling into / out of a subflow) so a drilled subgraph recenters
  instead of inheriting the parent's pan/zoom. `TracedFlow` wires this to the
  current drill target.
- **`softenLoopStyle`** (exported from `LoopBackEdge`) — dashed, muted-opacity,
  thinner, rounder loop edges so back-edges recede behind the forward flow.

### Fixed

- **`aggregateMountStatus` active-marking.** A subflow mount is now marked
  "active" only when one of its internals is *currently* active — never on merely
  past-done internals. Previously, once subflow internals were materialised for
  drill, a looping subflow's earlier-iteration done members could steal "active"
  from the real live top-level node (its NOW highlight would disappear).

### Tests

- `aggregateMountStatus`, `useChartAutoRefit`, `softenLoopStyle`.

## [0.21.0]

Chart rendering upgrades for merge-tree + time-travel charts. Additive only.

### Added

- **`traceGroupLayout`**: group-based straight-trunk layout (longest-path ranks +
  span/fork-origin-centered merges) for staggered-merge charts, plus
  `dagreTraceLayout`, `groupLayout`, `loopRouting`, `stepRouting`,
  `snapLinearSuccessors` internals.
- **New node/edge renderers**: `SlotPillNode` (context slots), `GroupContainerNode`
  (nested subflow boxes), `LoopBackEdge` (right-margin loop curve), `SmartStepEdge`
  (rank-skipping routing).
- **`<TracedFlow coActiveStageIds>`**: ORs a co-active set into `active` for ALL
  node types (stage + custom), so a consumer can light a whole parallel cohort
  (context slots, parallel branches) at one cursor.
- `StageNode` `emphasis` (hero / plumbing) styling + size hints.
- `test:coverage` script + v8 coverage reporting + README coverage badge.

### Changed

- `dist` migration: per-component output replaced by tsup-bundled
  `index` / `flowchart` / `copyForLLM` + chunks.

## [0.20.0]

Consumer-controlled rendering extension points on `<TraceFlow>` and
`<TracedFlow>`. Additive only — no breaking changes.

### Added

- **`nodeTypes?: NodeTypes` prop** on `<TraceFlow>` and `<TracedFlow>`
  — consumer-supplied xyflow node types, merged with the built-in
  `{ stageNode: StageNode }` registry. Consumer keys OVERRIDE the
  default. Pass `{ stageNode: MyNode }` to replace the default stage
  renderer entirely, or add new keys for nodes you push into the
  graph with a custom `type` field (e.g.,
  `nodeTypes={{ stageNode: StageNode, myKind: MyNode }}` and push
  nodes with `type: 'myKind'`).
- **`edgeTypes?: EdgeTypes` prop** — pass-through to xyflow with no
  built-in defaults. Register custom edge components for edges you
  push with `type: 'myEdge'`.
- **`children?: React.ReactNode` slot** rendered INSIDE `<ReactFlow>`,
  after the built-in `<Background>`. Use this to mount accessory
  components like `<Controls />`, `<MiniMap />`, or custom legends.
- Documented escape-hatch contract on `TraceNodeData` and `TraceEdgeData`
  (both already structurally extend `Record<string, unknown>`).
  Consumers can attach arbitrary fields without TypeScript friction;
  the default `StageNode` renderer ignores fields it doesn't recognize,
  so adding consumer fields is non-breaking even with the default
  renderer.

### Changed

- `toStageNode` / `toStageNodeWithOverlay` now respect consumer-supplied
  `node.type`. If a node has a `type` OTHER than the recorder's
  default `"stage"`, it passes through unchanged with its data
  intact. Previously every node was force-typed to `"stageNode"`,
  which meant consumer registrations in `nodeTypes` never routed.
  The runtime overlay (done / active / error decoration) is
  intentionally NOT applied to consumer custom nodes — the
  consumer's component owns its visual state.

### Consumer use cases unblocked

- `agentfootprint-lens` can now consume `<TraceFlow>` instead of
  maintaining its own `<ReactFlow>` wrapper — pass dagre-laid-out
  nodes via `layout="passthrough"`, register the agent renderers via
  `nodeTypes={{ lensStage, lensUser }}`, add `<Controls />` via the
  children slot.
- Custom node payload extensions (badges, retry counts, model names,
  domain semantic labels) now flow end-to-end through the recorder
  pipeline without TS fighting consumers.

### Tests

- 338 / 338 passing. Build clean (tsup CJS + ESM + types).

## [0.19.0]

Tracks footprintjs v6.0.0 + a substantial UI/tracing rewrite that
landed across recent sessions.

### Added

- **L8 trace stack** — `createTraceBundle`, `NodeView`, `CommitFlow`,
  `ChainTree`, `RunSlider`, `TraceExplorerShell`. New composable
  primitives for time-travel debugging that wrap footprintjs's
  per-stage events into a UI-ready translator + view layer.
- **`<TracedFlow>`** — react-flow visualizer with runtime overlay,
  live highlighting as the executor scrubs through stages, and
  drill-into-subflow with breadcrumbs.
- **Subflow drill-down series** — auto-refit on chart swap, mount-
  status aggregation, sidebar nav reset, three-tier overlay
  (linear / decider / fork / selector / subflow-mount all visited
  via the unified onStageExecuted in footprintjs v6).
- **`walkSubflowSpecInto`** internal helper (mirrors footprintjs's
  `walkSubflowSpec` shape; local to preserve the no-`footprintjs`-dep
  boundary). 9 unit tests for mirror-drift guard.
- `'emit'` added to `NarrativeEntry.type` union for parity with
  footprintjs v6's emit channel.

### Removed

- **`tagSubflowMembers.ts`** (~123 LOC) — connected-component
  workaround obsolete now that footprintjs v6's mount event carries
  `subflowSpec` + `subflowPath`. The recorder walks the spec inline
  via `walkSubflowSpecInto`.
- **Duplicate `onDecision` / `onFork` / `onSelected` handlers** in
  `createTraceRuntimeOverlay.ts` (~38 LOC). footprintjs v6 fires
  `onStageExecuted` uniformly for every stage kind — a single
  handler suffices. Latent NodeView visited-state bug also fixed
  as a side effect.
- Legacy `FlowchartView.tsx`, `TracedFlowchartView.tsx`,
  `specToReactFlow.ts` (replaced by the L8 stack).

### Changed

- `MinimalFlowRecorder` mirror trimmed to just the events we
  consume now (`onStageExecuted`, `onError`, `onRunStart`, `onRunEnd`).
- `RuntimeStageExecutedEvent` mirror gained the `stageType`
  discriminator field for parity with footprintjs v6.
- `SubflowMountedEvent` mirror gained optional `subflowSpec` +
  `subflowPath` fields. Typed as `unknown` for the spec to preserve
  the loose-coupling boundary.

### Dependencies

- Bump @xyflow/react ^12.10.1 → ^12.10.2
- Bump react ^19.2.0 → ^19.2.5
- Bump react-dom ^19.2.0 → ^19.2.5

## [0.18.1] - 2026-04-20

### Fixed
- **`FootprintTheme` wrapper div uses `display: contents`** so its
  box is invisible to the host's layout. Previously the wrapper
  participated in flex/grid layout as a block-level div that auto-
  sized to its content — which silently collapsed descendants that
  relied on `flex: 1` / `height: 100%` to fill the theme root. The
  bug manifested as "tabpanel / card / scroller height = 0" inside
  themed trees; host apps had to add workaround CSS like
  `.tab-content > .fp-theme-root { flex: 1; display: flex; }` to
  cope. With `display: contents`, CSS custom property inheritance
  still flows (vars cascade via the DOM, not the render tree) while
  the layout box is removed. Consumers no longer need workaround
  CSS. One caveat: `display: contents` elements are removed from
  the accessibility tree in Safari <15.4 — the wrapper is purely
  presentational so this is acceptable.

## [0.18.0] - 2026-04-19

### Added
- **`<NarrativePanel>` "Copy for LLM" now exports the full debug
  bundle** when optional `runtimeSnapshot` + `spec` props are provided.
  The copied Markdown now includes: rendered narrative, **Final Shared
  State**, **Commit Log** (per-stage writes keyed by `runtimeStageId`),
  **Recorder Snapshots** (metrics, tokens, instructions, emit events),
  **Subflow Results**, and the flowchart **Spec** (topology).
  Previously only the rendered text was copied, which told the story
  but not the payloads. Paste into Claude and ask "why did iter N
  fail?" — the model now has everything it needs.
- `ExplainableShell` forwards `runtimeSnapshot` + `spec` through to
  the Narrative tab's RightPanel → NarrativePanel so the enhanced
  copy bundle works in the standard zero-boilerplate setup.
- Safe JSON serialization helper (`safeJsonStringify`) in NarrativePanel
  handles circular references + caps output at 500KB so clipboard
  pastes stay responsive on very long runs.

### Fixed
- **GanttTimeline showed 0ms durations for every stage.**
  `extractStageTimings` in `adapters/fromRuntimeSnapshot.ts` still
  read the legacy `MetricRecorder.data.stages[stageName].totalDuration`
  shape, but MetricRecorder now emits
  `data.steps[runtimeStageId] = {stageName, duration, ...}`
  per-execution. Adapter now iterates `data.steps`, extracts
  `{stageName, duration}` per entry, and sums durations by
  `stageName` so looped stages (e.g. CallLLM × N iters) show
  cumulative wall time. Legacy `data.stages` shape still accepted
  for back-compat with older snapshots.

## [0.17.0] - 2026-04-18

### Added
- **`<TraceViewer>`** — drop-in component that renders an `agentfootprint.exportTrace()` JSON as a fully interactive Behind-the-Scenes view. Accepts a parsed `AgentfootprintTrace` object or a raw JSON string; validates `schemaVersion === 1`; surfaces parse / validation errors via an optional `onError` callback. Internally a thin shell over `toVisualizationSnapshots` + `<ExplainableShell />` — same composition consumers would write by hand. Drop into any React app to give users a "paste a trace, debug visually" workflow without re-executing the agent.
  ```tsx
  import { TraceViewer } from 'footprint-explainable-ui';

  <TraceViewer trace={pastedJsonString} fallback={<div>Paste a trace</div>} />
  ```
- **`AgentfootprintTrace` + `TraceParseError` types** exported from the main entry. Pin consumers to `schemaVersion: 1`; future shape changes ship as new schema versions with multi-version dispatch.
- **11 new tests** (5 patterns) covering parse + validation surface, JSDOM `ResizeObserver` polyfill added to `test/setup.ts`.

## [0.16.0] - 2026-04-16

### Added
- **RightPanel with two modes** — Insights and What Happened. Memoized toggle between high-level analytics (recorder views, quality scores) and event-level detail (narrative entries, raw log). Replaces the single-view right column with a mode-switched layout in `ExplainableShell`.
- **Data Trace discoverability** — the panel now teaches its own capability. Empty state explains *"Backward causal chain — trace any value back to the stage that created it."* When frames exist, the header gains an italic subtitle *"Every value here was derived from the stages below."* — surfacing the differentiator at the moment of first encounter.

## [0.12.1] - 2026-03-20

### Added
- **90 unit tests** — Comprehensive test coverage for narrative sync (position-based), heading numbering (Stage/Selector/Subflow N.M), entry filtering, and loop edge creation in specToReactFlow.

### Fixed
- **Stage 4 after Subflow 3.x** — Root counter increments for subflow step so subsequent stages number correctly.

## [0.12.0] - 2026-03-20

### Added
- **Narrative headings** — Type-specific headings: `Stage N`, `Selector N`, `Decider N`, `Subflow N.M`. Stage numbering accounts for selectors and subflows (Stage 1 → Selector 2 → Subflow 3.1/3.2 → Stage 4).
- **Position-based narrative sync** — Replaces set-based stageId matching with sequential position mapping. Correctly handles loops (same stageId at different iterations) and parallel subflows.
- **Subflow filtering** — Main narrative hides subflow-internal entries (stages, steps inside subflows). Shows Entering markers, hides Exiting markers. Internal stages appear in drill-down view only.

### Fixed
- **Flowchart renders for all specs** — No longer requires subflows. SubflowTree sidebar only shows when spec has subflow nodes.
- **Loop back-edge rendering** — Fixed edge target to use stageId instead of name. Dotted loop arrow now appears in the flowchart.
- **Stage 4 numbering after subflows** — Root counter increments for subflow step so subsequent stages number correctly.

## [0.11.5] - 2026-03-20

### Changed
- **Narrative hides subflow internals** — StoryNarrative filters out subflow-internal entries (stages, steps, conditions inside subflows) and Entering/Exiting markers. The main narrative shows only root-level entries + [Selected]/[Parallel] markers. Internal stages appear in the drill-down view. Future count accurately reflects visible entries only.

## [0.11.4] - 2026-03-20

### Added
- **Subflow group headers in narrative** — StoryNarrative shows subflow ID headers when `subflowId` changes between entries. Subflow entries are grouped consecutively and indented for readability in parallel execution flows.

## [0.11.3] - 2026-03-20

### Fixed
- **Narrative sync with stageId + subflowId** — StoryNarrative now matches entries using `stageId`, `subflowId`, and `stageName` against the revealed snapshot set. Entries without identifiers belong to the previous revealed section. Works correctly with selectors, forks, parallel branches, and subflows.
- **NarrativeEntry type includes `stageId` and `subflowId`** — Matches footprintjs v0.17.2 `CombinedNarrativeEntry` shape.

## [0.11.2] - 2026-03-20

### Fixed
- **Narrative sync uses `stageId`** — StoryNarrative now matches entries by `stageId` (stable build-time identifier from footprintjs) instead of fragile boundary counting. Falls back to `stageName` for backward compatibility. Fixes narrative desync with selectors, forks, and parallel branches.

## [0.11.1] - 2026-03-20

### Fixed
- **Flowchart starts at Stage 1** — Reverted `snapshotIdx` initial value to 0 so the flowchart loads at the first stage instead of jumping to the last.

## [0.11.0] - 2026-03-20

### Changed
- **Tabs moved into details panel** — RESULT/MEMORY/NARRATIVE tabs are no longer top-level. They render inside the collapsible DETAILS panel on the right. Topology (flowchart) is always visible when the spec has subflows; otherwise the details panel takes full width.
- **Dynamic tab list** — Result + Memory are always present. Narrative tab appears only when `narrativeEntries` or `narrative` data exists. Custom recorder views append via `recorderViews` prop.
- **Auto-detected recorder tabs** — When `runtimeSnapshot.recorders[]` contains entries (from `FlowRecorder.toSnapshot()`), ExplainableShell auto-generates tabs with a JSON view. Explicit `recorderViews` take precedence on ID conflict.
- **Default tab** — Falls back to first available tab when `defaultTab` doesn't match a valid tab ID.

### Fixed
- **Container resize detection** — `ResizeObserver` on the shell container dispatches `resize` events so ReactFlow refits when parent panels (e.g. code editor) collapse/expand.
- **ReactFlow fitView on mount** — Added a delayed `fitView` call on mount to handle initial layout before container dimensions settle.

## [0.10.1] - 2026-03-19

### Fixed
- **Narrative position preserved on tab switch** — Removed `setSnapshotIdx(999)` from `handleTabChange` that was forcing the narrative to jump to the last stage every time the user switched between RESULT/MEMORY/NARRATIVE tabs.

## [0.7.3] - 2026-03-18

### Fixed
- **TypeScript subpath resolution** — Added `typesVersions` field to package.json so `import ... from 'footprint-explainable-ui/flowchart'` resolves correctly in all TypeScript `moduleResolution` modes (bundler, node16, etc.).

## [0.7.2] - 2026-03-18

### Added
- **`isLazy` visual treatment for lazy subflow nodes** — Nodes with `isLazy: true` in the spec render with dashed borders and a cloud icon when unresolved. After execution, they appear as normal solid-bordered subflow nodes. Supports the graph-of-services pattern from footprintjs v0.15.0.
  - `SpecNode.isLazy` — new optional field flows through `LayoutNode` → `StageNodeData`
  - New icon cases: `lazy`, `service`, `cloud` — cloud outline SVG
  - Dashed border applied to both rectangle and diamond node shapes

## [0.7.1] - 2026-03-17

### Fixed
- **Trace overlay matching** — `stageLabel` now uses `node.id` (stable stage identifier) instead of `node.name` which may carry `[service-name]` display prefixes after multi-service run merging. Fixes flowchart nodes not highlighting during trace playback.
- **Null guards for spec nodes** — Prevents crash when spec tree contains null/undefined nodes in children arrays or `hasSubflowNodes` traversal.

## [0.8.0] - 2026-03-16

### Added
- **Collapsible panel UX (line + pill pattern)** — `HLinePill` (horizontal) and `VLinePill` (vertical) components. Collapsed = thin line with centered pill button. Expanded = full panel with pill handle on closing edge.
- **`panelLabels` prop** — semantic keys `{ topology?, details?, timeline? }` to customize pill labels. Defaults: "Topology" / "Details" / "Timeline". Consumers can override (e.g. "What Ran" / "What Happened" / "How Long").
- **`defaultExpanded` prop** — `{ topology?, details?, timeline? }` controls which panels start open. Default: `{ details: true }` (flowchart + memory — the library's unique value).
- **`title` prop** — sets breadcrumb root label (default: "Flowchart").
- **`PanelLabels` and `DefaultExpanded` types exported** from package index.
- **`FitViewOnResize`** — ReactFlow auto-calls `fitView()` when container resizes (panel expand/collapse).
- **Mobile responsive layout** — `ResizeObserver` detects `<640px`, switches to stacked vertical layout with all panels auto-collapsed. Flowchart gets fixed 350px height, content scrolls.

### Changed
- **3-panel desktop layout** — SubflowTree (left, VLinePill handle) | Flowchart (center) | Memory/Narrative (right, VLinePill handle). Both side panels independently collapsible.
- **`DrillDownEntry.parentSnapshotIdx`** — restores slider position when navigating back via breadcrumb.
- **Tab bar hidden** when only 1 tab. AI-Compatible removed from default tabs.
- **VLinePill `side` prop** — `"left"` or `"right"` for correct arrow direction per panel edge.

## [0.7.0] - 2026-03-16

### Changed
- **ExplainableShell rewritten as pure orchestrator** — owns drill-down stack, snapshot index, and right-panel toggle ("memory" | "narrative"). Flowchart is always visible; right panel swaps between Memory (Scope Recorder / commit history) and Narrative (FlowRecorder). Subflow drill-down resolves via `subflowResultToSnapshots` with scoped narrative entries.
- **TracedFlowchartView simplified to dumb renderer** — no internal navigation state. Always sends string `node.id` via `onNodeClick`; shell decides whether click means drill-down or snapshot jump.
- **Adapter fallback narrative improved** — when no narrative entries match (e.g. subflow internals before footprintjs v0.14.0), builds basic narrative from stage name, description, and `stageWrites` keys instead of showing placeholder text.

### Added
- **MemoryPanel** — thin composition of MemoryInspector + ScopeDiff. Data source: Scope Recorder / commit history.
- **NarrativePanel** — wraps StoryNarrative or NarrativeTrace with progressive reveal logic. Data source: FlowRecorder.
- **StoryNarrative** — rich rendering of structured `NarrativeEntry[]` with progressive reveal counting stage and subflow boundaries.
- **`subflowResultToSnapshots`** strips subflow name prefix so stage names match spec nodes.

## [0.5.0] - 2026-03-12

### Changed
- **Memory view uses `stageWrites` instead of diagnostic logs** — `fromRuntimeSnapshot` adapter now builds cumulative memory from `stageWrites` (actual `setValue()`/`updateValue()` calls) instead of `node.logs`. Diagnostic keys like `writeTrace` and `deciderRationale` no longer appear in the memory panel.
- **`buildNarrative` reports actual memory writes** — narrative sentences now reference `stageWrites` keys instead of diagnostic log keys.
- **`DEFAULT_EXCLUDED_KEYS` cleared** — no longer needed since memory view only shows real state mutations.
- **"PIPELINE" label renamed to "FLOWCHART"** in `SubflowTree` component.
- **Subflow section hidden when empty** — `SubflowTree` no longer renders the subflow section when there are no subflows.

### Added
- **Cumulative memory tracking** — adapter accumulates `stageWrites` across the execution chain so each stage shows the full memory state up to that point.
- **`stageReads` passthrough** — adapter forwards `stageReads` from runtime snapshots for UI "read cursor" annotations.
- Tests for cumulative memory, diagnostic log exclusion, and value deletion via `stageWrites`.

## [0.4.0] - 2026-03-11

### Added
- `TracedFlowchartView` — self-contained flowchart component that accepts `spec` + optional `snapshots`/`snapshotIndex` and handles overlay computation, subflow drill-down, and breadcrumb navigation internally. No manual `ExecutionOverlay` construction needed.
- `GanttTimeline` collapsible mode — `maxVisibleRows` prop (default: 5) collapses the timeline with an expand/collapse toggle. Auto-scrolls to keep the active stage visible when collapsed.
- `GanttTimeline` row height consistency for smooth collapse/expand animations.

### Changed
- `GanttTimelineProps` — added `maxVisibleRows?: number` prop.

## [0.3.2] - 2026-03-11

### Added
- Full playground example in README showing `useFlowchartData` hook pattern with flowchart, time-travel, and detail panels.

## [0.3.1] - 2026-03-11

### Added
- Comprehensive README with flowchart visualization, subflow drill-down, adapter, and theming guides.

## [0.3.0] - 2026-03-11

### Added
- `useSubflowNavigation` hook — manages breadcrumb stack for subflow drill-down navigation.
- `SubflowBreadcrumb` component — renders clickable breadcrumb bar (Root > SubflowA > ...).
- `currentSubflowNodeName` field on `SubflowNavigation` — name of the drilled-into subflow node.
- Overlay passthrough to subflow levels (previously only applied at root).

## [0.2.0] - 2026-03-09

### Added
- `specToReactFlow` — converts pipeline spec to ReactFlow nodes/edges with execution overlay.
- `StageNode` — theme-aware custom node with step badges, pulse rings, and subflow indicators.
- Loop edge routing via right-side handles to avoid center overlap.
- Google Maps-style execution path with glow effect.
- Theme-aware flowchart defaults from `--fp-*` CSS variables.

## [0.1.0] - 2026-03-08

### Added
- Initial release with core components: `ExplainableShell`, `TimeTravelControls`, `NarrativeTrace`, `NarrativeLog`, `ScopeDiff`, `ResultPanel`, `MemoryInspector`, `GanttTimeline`, `SnapshotPanel`.
- `FlowchartView` component wrapping ReactFlow with execution state coloring.
- `toVisualizationSnapshots` and `createSnapshots` adapters.
- `FootprintTheme` provider with `coolDark`, `warmDark`, `warmLight` presets.
- CSS variable theming via `--fp-*` tokens.
- Size variants (`compact`, `default`, `detailed`) and unstyled mode with `data-fp` attributes.
- Separate `footprint-explainable-ui/flowchart` entry point (tree-shakeable, requires `@xyflow/react`).
