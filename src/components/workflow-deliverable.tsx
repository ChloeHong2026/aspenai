export function WorkflowDeliverable({ title, note, items, kind }: {
  title: string;
  note: string;
  items: string[];
  kind: "folder" | "document";
}) {
  return (
    <figure className="workflow-deliverable">
      <figcaption>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={kind === "folder" ? "M3 6h7l2 2h9v12H3z M3 11h18" : "M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8"} />
        </svg>
        <span>{title}</span>
      </figcaption>
      <ul className="check-list">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
      <p>{note}</p>
    </figure>
  );
}
