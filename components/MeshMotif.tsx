/**
 * Variant B background motif: a dotted "mesh" field plus a small node-graph
 * SVG anchored to the top-right of the main column. Purely decorative.
 */
export default function MeshMotif() {
  return (
    <div className="motif" aria-hidden="true">
      <div className="mesh" />
      <svg className="nodes" viewBox="0 0 230 170" fill="none" stroke="var(--accent)">
        <line x1="20" y1="30" x2="90" y2="60" />
        <line x1="90" y1="60" x2="60" y2="130" />
        <line x1="90" y1="60" x2="170" y2="40" />
        <line x1="170" y1="40" x2="200" y2="110" />
        <line x1="60" y1="130" x2="140" y2="150" />
        <line x1="140" y1="150" x2="200" y2="110" />
        <line x1="90" y1="60" x2="140" y2="150" />
        <g fill="var(--accent)" stroke="none">
          <circle cx="20" cy="30" r="4" />
          <circle cx="90" cy="60" r="5" />
          <circle cx="60" cy="130" r="4" />
          <circle cx="170" cy="40" r="4" />
          <circle cx="200" cy="110" r="4" />
          <circle cx="140" cy="150" r="4" />
        </g>
      </svg>
    </div>
  );
}
