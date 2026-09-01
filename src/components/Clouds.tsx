const SEGMENTS = [120, 145, 100, 165, 130, 110, 155, 120, 140, 125, 130];
const H = 120;
const TOP = 58;

function cloudPath() {
  const arcs = SEGMENTS.map((w) => `a${w / 2},${(w * 0.42).toFixed(1)} 0 0 1 ${w},0`).join("");
  return `M0,${H} V${TOP} ${arcs} V${H} Z`;
}

/** Puffy cloud band that sits at the bottom edge of a section,
 *  painted in the colour of the section that follows it. */
export function Clouds({ fill }: { fill: string }) {
  return (
    <svg
      viewBox={`0 0 1440 ${H}`}
      preserveAspectRatio="none"
      aria-hidden
      data-parallax="cloud"
      className="pointer-events-none absolute bottom-[-1px]"
      // over-sized so the parallax drift never exposes a gap at the edges
      style={{ height: "clamp(34px, 5.2vw, 74px)", width: "108%", left: "-4%", color: fill }}
    >
      <path d={cloudPath()} fill="currentColor" />
    </svg>
  );
}
