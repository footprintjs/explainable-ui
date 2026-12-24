import "./opening.css";

/** The other hosted demos. Built next to this page by pages.yml. */
const MORE = [
  { label: "Seven workflows", href: "./local-playground/" },
  { label: "Isometric view", href: "./local-playground/?look=isometric" },
  { label: "Deployment shapes", href: "./deployment-shapes/" },
  { label: "Document handoff", href: "./diagram-appearance/" },
  { label: "Custom controls", href: "./headless-controller/" },
  { label: "Record slider", href: "./record-slider/" },
  { label: "GitHub", href: "https://github.com/footprintjs/explainable-ui" },
];

/** What a visitor reads first: the name, one sentence, where else to go. */
export function Opening() {
  return (
    <header className="opening">
      <h1>Flow Lens</h1>
      <p>A recorded run, drawn as a flowchart. Step through it, and follow a value back to the steps it came from.</p>
      <nav aria-label="More demos">
        {MORE.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>
    </header>
  );
}
