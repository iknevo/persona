/** Four squares, one per pair. Matches src/app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} shapeRendering="crispEdges" aria-hidden>
      <path fill="#000" d="M0 0h12v12H0z" />
      <path fill="#41a6f6" d="M1 1h4v4H1z" />
      <path fill="#ffcd75" d="M7 1h4v4H7z" />
      <path fill="#38b764" d="M1 7h4v4H1z" />
      <path fill="#ef7d57" d="M7 7h4v4H7z" />
    </svg>
  );
}
