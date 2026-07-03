import ParticleField from "./ParticleField";

/**
 * Background motif: a dotted "mesh" field plus an animated node-graph anchored
 * to the top-right of the main column. Purely decorative. The node-graph is a
 * live particle field (see `ParticleField`); the brand accent is read from the
 * `--brand` CSS var injected on <html>.
 */
export default function MeshMotif() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="mesh absolute inset-0 opacity-50" />
      <ParticleField />
    </div>
  );
}
