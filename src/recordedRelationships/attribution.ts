/** One display contract shared by the two independent relationship admission boundaries. */
const attributions = Object.freeze({
  "per-write": Object.freeze({ label: "Per-write link", caption: undefined }),
  stage: Object.freeze({ label: "Step-level link", caption: "Step" }),
  "recorded-control": Object.freeze({ label: "Recorded control", caption: undefined }),
  "recorded-read": Object.freeze({ label: "Recorded read", caption: "Read" }),
  "recorded-derivation": Object.freeze({ label: "Recorded computation", caption: "Derived" }),
  "recorded-write": Object.freeze({ label: "Recorded write (retained value)", caption: "Kept" }),
});

export type RecordedAttribution = keyof typeof attributions;

export function isRecordedAttribution(value: unknown): value is RecordedAttribution {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(attributions, value);
}

/** Retained values and computations both describe data relationships. */
export function admitsRecordedAttribution(value: unknown, kind: unknown): value is RecordedAttribution {
  if (!isRecordedAttribution(value)) return false;
  if (value === "recorded-write" || value === "recorded-derivation") return kind === "data";
  return true;
}

export function recordedAttributionLabel(value: RecordedAttribution): string {
  return attributions[value].label;
}

/** Raw renderer callers keep their existing generic kind caption for an unknown attribution. */
export function recordedAttributionCaption(value: unknown, kind: unknown): string {
  if (isRecordedAttribution(value)) {
    const caption = attributions[value].caption;
    if (caption !== undefined) return caption;
  }
  return kind === "control" ? "Rule" : kind === "data" ? "Data" : "Link";
}
