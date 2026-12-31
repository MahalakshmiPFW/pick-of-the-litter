const PAD = "M60 56c15 0 32 17 32 33c0 12-9 18-19 16c-6-1-8-4-13-4s-7 3-13 4c-10 2-19-4-19-16c0-16 17-33 32-33Z";
const TOES = [
  [24, 52, -20],
  [44, 30, -8],
  [76, 30, 8],
  [96, 52, 20],
];

/** The yellow paw logo. With `animate`, the pad pops in, then each toe. */
export function PawLogo({ size = 112, color = "#FFC93C", animate = false, delay = 0 }) {
  const pop = (i: number) =>
    animate ? { className: "anim anim-pop", style: { animationDelay: `${delay + i * 0.1}s` } } : {};
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} fill={color} aria-hidden="true" className="block overflow-visible">
      <g {...pop(0)}>
        <path d={PAD} />
      </g>
      {TOES.map(([x, y, r], i) => (
        <g key={i} {...pop(i + 1)}>
          <ellipse cx={x} cy={y} rx={11} ry={14} transform={`rotate(${r} ${x} ${y})`} />
        </g>
      ))}
    </svg>
  );
}

type Kind = "dog" | "rabbit" | "cat" | "bird";

function Print({ kind }: { kind: Kind }) {
  if (kind === "dog")
    return (
      <>
        <path d="M50 48c15 0 28 13 28 26c0 11-8 16-16 14c-5-1-8-3-12-3s-7 2-12 3c-8 2-16-3-16-14c0-13 13-26 28-26Z" />
        {[[21, 40, -22], [39, 22, -8], [61, 22, 8], [79, 40, 22]].map(([x, y, r]) => (
          <ellipse key={x} cx={x} cy={y} rx={10} ry={12} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </>
    );
  if (kind === "cat")
    return (
      <>
        <path d="M28 70c0-13 10-22 22-22s22 9 22 22c0 7-4 11-9 11c-4 0-7-2-13-2s-9 2-13 2c-5 0-9-4-9-11Z" />
        {[[25, 43], [41, 27], [59, 27], [75, 43]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={10} />)}
      </>
    );
  if (kind === "rabbit")
    return (
      <>
        <ellipse cx={50} cy={64} rx={17} ry={27} />
        {[[34, 28], [46, 21], [58, 21], [68, 29]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7} />)}
      </>
    );
  return (
    <g fill="none" strokeWidth={12} strokeLinecap="round">
      <path d="M50 60L28 30M50 60V22M50 60L72 30M50 60V82" />
    </g>
  );
}

const TRAIL: { kind: Kind; x: number; y: number; r: number; d: number; size: number }[] = [
  { kind: "dog", x: 34, y: 52, r: 150, d: 0, size: 30 },
  { kind: "rabbit", x: 82, y: 92, r: 125, d: 0.25, size: 27 },
  { kind: "cat", x: 72, y: 146, r: 150, d: 0.5, size: 26 },
  { kind: "bird", x: 122, y: 186, r: 125, d: 0.75, size: 26 },
];

/** Dog, rabbit, cat and bird prints walking toward the logo. Decorative only. */
export function PawTrail() {
  return (
    <div aria-hidden="true">
      {TRAIL.map(({ kind, x, y, r, d, size }) => (
        <div
          key={kind}
          className="anim anim-walk absolute"
          style={{ left: x, top: y, transform: `rotate(${r}deg)`, opacity: 0.7, animationDelay: `${d}s` }}
        >
          <svg
            viewBox="0 0 100 100"
            width={size}
            height={size}
            className="anim-glow block overflow-visible"
            style={{ animationDelay: `${d}s` }}
            {...(kind === "bird" ? { stroke: "#FFC93C" } : { fill: "#FFC93C" })}
          >
            <Print kind={kind} />
          </svg>
        </div>
      ))}
    </div>
  );
}