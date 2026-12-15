type Branches = { alternateLabel: string; takenLabel: string };

/** The grid reserves a separate track for each connector. Both branches start
 * at the very same point. No DOM measurement, marker IDs or global SVG defs. */
export function Junction({ branches, reverse, single }: { branches?: Branches; reverse?: boolean; single?: boolean }) {
  const join = !branches;
  return <div className={join ? "dt-join" : "dt-branches"} data-reverse={reverse}>
    <svg className="dt-wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {single ? <path d="M0 50H100" /> : join
        ? <path d="M0 25 C60 25 40 50 100 50 C40 50 60 75 0 75" />
        : <><path className="dt-skip" d="M0 50 C65 50 35 25 100 25" />
          <path d="M0 50 C65 50 35 75 100 75" /></>}
    </svg>
    <svg className="dt-narrow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {single ? <path d="M50 0V100" /> : join
        ? <path d="M25 0 C25 60 50 40 50 100 C50 40 75 60 75 0" />
        : <><path className="dt-skip" d="M50 0 C50 65 25 35 25 100" />
          <path d="M50 0 C50 65 75 35 75 100" /></>}
    </svg>
    {branches && <><span>{branches.alternateLabel}</span><span>{branches.takenLabel}</span></>}
  </div>;
}

export function Link({ reverse }: { reverse?: boolean }) {
  return <div className="dt-link" data-reverse={reverse} aria-hidden="true" />;
}
