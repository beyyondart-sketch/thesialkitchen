/**
 * Global SVG clip-path definitions for architectural image masks.
 * Use with the .arch-mughal, .arch-scallop and .arch-window classes.
 */

/** Builds a multifoil (cusped) arch in objectBoundingBox units. */
function scallopPath(cusps = 9) {
  const cx = 0.5;
  const cy = 0.46;
  const rx = 0.47;
  const ry = 0.43;
  const pts: [number, number][] = [];
  for (let i = 0; i <= cusps; i++) {
    const a = Math.PI - (Math.PI * i) / cusps;
    pts.push([cx + rx * Math.cos(a), cy - ry * Math.sin(a)]);
  }
  const f = (n: number) => n.toFixed(4);
  let d = `M0,1 L0,${f(cy)} L${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < cusps; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    // push control point outward from the arch centre
    const nx = mx - cx;
    const ny = my - cy;
    const len = Math.hypot(nx, ny) || 1;
    const k = 0.075;
    d += ` Q${f(mx + (nx / len) * k)},${f(Math.max(0, my + (ny / len) * k))} ${f(x2)},${f(y2)}`;
  }
  d += ` L1,${f(cy)} L1,1 Z`;
  return d;
}

export const MUGHAL_ARCH =
  "M0,1 L0,0.42 C0,0.25 0.2,0.17 0.36,0.105 C0.45,0.068 0.49,0.03 0.5,0 C0.51,0.03 0.55,0.068 0.64,0.105 C0.8,0.17 1,0.25 1,0.42 L1,1 Z";

export const SCALLOP_ARCH = scallopPath(9);

export function ClipPaths() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <clipPath id="clip-mughal" clipPathUnits="objectBoundingBox">
          <path d={MUGHAL_ARCH} />
        </clipPath>
        <clipPath id="clip-scallop" clipPathUnits="objectBoundingBox">
          <path d={SCALLOP_ARCH} />
        </clipPath>
        <clipPath id="clip-window" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.5 C0,0.22 0.22,0 0.5,0 C0.78,0 1,0.22 1,0.5 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
