import { baseSprite, characters } from "@/lib/test/characters";

/** A type's 16x16 pixel character. Decorative, so always put the type or name next to it. */
export function Sprite({ type, className }: { type: string; className?: string }) {
  const character = characters[type];
  if (!character) return null;
  const colors: Record<string, string> = { ...character.colors, K: "#000000", W: "#f4f4f4" };

  // One path per color keeps the markup small.
  const paths: Record<string, string> = {};
  baseSprite.forEach((row, y) =>
    [...row].forEach((basePixel, x) => {
      const overlay = character.overlay[y][x];
      const pixel = overlay === "." ? basePixel : overlay;
      if (pixel !== ".") paths[pixel] = `${paths[pixel] ?? ""}M${x} ${y}h1v1h-1z`;
    }),
  );

  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden>
      {Object.entries(paths).map(([pixel, d]) => (
        <path key={pixel} d={d} fill={colors[pixel]} />
      ))}
    </svg>
  );
}
