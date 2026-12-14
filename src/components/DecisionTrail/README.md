# DecisionTrail

Use this compact diagram when a saved investigation establishes one decision, the branch actually taken, and a known alternative. The host admits the evidence and writes the localized labels. The component has no reader, payment action or approval callback.

```tsx
import { DecisionTrail, type DecisionTrailModel } from "footprint-explainable-ui/flowchart";

function Investigation({ generation, facts }: { generation: number; facts: DecisionTrailModel }) {
  return <DecisionTrail recordKey={generation} model={facts} />;
}
```

- The first view links the recorded source, decision and outcome. The alternate branch stays muted. Press the outcome or the replay button to follow the recorded branch backward. Reduced motion skips straight to the source.
- Supply zero, one or two simultaneous observations. Dotted lines show context. They do not establish causation. Omit unsupported observations and name any gap in the source explanation.
- The second view starts with the original outcome. Supply two later events and a separate status in `following`. The status has no incoming arrow. A subsequent reply alone cannot establish what the user saw or whether an action was authorized.
- Use brief plain-text titles, details, headings and notes. Provide trusted decorative React icons only. Never pass executable content from recordings.
- Change `recordKey` when the investigation changes. This cancels pending replay and resets the view. Refreshing a status for the same record preserves selection and shows the new note.
- Theme the component with the existing panel, text, tracing, primary, warning, error and border variables. Its container selects horizontal or vertical layout. It needs no global SVG IDs or resize listeners.

The tests beside the component cover playback, interruption, status updates and switching records.
