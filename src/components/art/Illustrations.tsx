/**
 * ORIGINAL HAND-DRAWN STYLE LINE ILLUSTRATIONS
 * Every path carries pathLength="1" and the class "draw" so it can be animated
 * with a stroke-dashoffset "drawing" effect (see useDrawOnScroll).
 * Colour is inherited from `currentColor`.
 */
import type { SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement> & { title?: string; strokeWidth?: number };

const P = (props: SVGProps<SVGPathElement>) => <path pathLength={1} className="draw" {...props} />;
const C = (props: SVGProps<SVGCircleElement>) => <circle pathLength={1} className="draw" {...props} />;

function Svg({ title, children, strokeWidth = 1.4, ...rest }: ArtProps & { children: React.ReactNode }) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ─────────────────────────── Mughal arch outline ─────────────────────────── */
export function ArchOutline(props: ArtProps) {
  return (
    <Svg viewBox="0 0 240 340" {...props}>
      <P d="M12,338 V140 C12,92 58,70 92,52 C108,43 116,30 120,10 C124,30 132,43 148,52 C182,70 228,92 228,140 V338" />
      <P d="M28,338 V146 C28,106 66,86 98,70 C110,63 117,52 120,38 C123,52 130,63 142,70 C174,86 212,106 212,146 V338" opacity={0.6} />
      <P d="M120,10 V2" />
      <C cx="120" cy="2" r="1.6" />
      <P d="M4,338 H236" />
    </Svg>
  );
}

/* ─────────────────────────────── Lotus ─────────────────────────────── */
export function Lotus(props: ArtProps) {
  return (
    <Svg viewBox="0 0 200 140" {...props}>
      <P d="M100,18 C116,44 116,84 100,110 C84,84 84,44 100,18 Z" />
      <P d="M100,40 V100" opacity={0.5} />
      <P d="M100,110 C72,96 56,62 60,34 C80,48 96,78 100,110" />
      <P d="M100,110 C128,96 144,62 140,34 C120,48 104,78 100,110" />
      <P d="M100,112 C62,112 32,92 22,62 C52,64 82,84 100,112" />
      <P d="M100,112 C138,112 168,92 178,62 C148,64 118,84 100,112" />
      <P d="M98,113 C70,120 40,116 14,100 C40,92 72,98 98,113" opacity={0.75} />
      <P d="M102,113 C130,120 160,116 186,100 C160,92 128,98 102,113" opacity={0.75} />
      <P d="M40,124 C70,118 130,118 160,124" />
      <P d="M62,134 C86,130 114,130 138,134" opacity={0.6} />
    </Svg>
  );
}

/* ─────────────────────────────── Peacock ─────────────────────────────── */
const feathers = Array.from({ length: 11 }, (_, i) => {
  const a = (-168 + (i * 156) / 10) * (Math.PI / 180);
  const r = 150;
  const bx = 200;
  const by = 262;
  const ex = bx + r * Math.cos(a);
  const ey = by + r * Math.sin(a);
  const cx = bx + r * 0.55 * Math.cos(a + 0.06);
  const cy = by + r * 0.55 * Math.sin(a + 0.06);
  const rot = (a * 180) / Math.PI + 90;
  return { ex, ey, cx, cy, rot, bx, by };
});

export function Peacock(props: ArtProps) {
  return (
    <Svg viewBox="0 0 400 360" {...props}>
      {feathers.map((f, i) => (
        <g key={i}>
          <P d={`M${f.bx},${f.by} Q${f.cx.toFixed(1)},${f.cy.toFixed(1)} ${f.ex.toFixed(1)},${(f.ey + 14).toFixed(1)}`} opacity={0.7} />
          <g transform={`translate(${f.ex.toFixed(1)} ${f.ey.toFixed(1)}) rotate(${f.rot.toFixed(1)})`}>
            <P d="M0,-22 C15,-12 15,12 0,20 C-15,12 -15,-12 0,-22 Z" />
            <P d="M0,-12 C8,-6 8,6 0,10 C-8,6 -8,-6 0,-12 Z" />
            <C cx="0" cy="0" r="3.2" />
            <P d="M-14,6 C-20,14 -22,24 -18,32 M14,6 C20,14 22,24 18,32" opacity={0.55} />
          </g>
        </g>
      ))}
      {/* body */}
      <P d="M200,232 C230,250 234,292 212,320 C200,334 178,326 174,302 C170,280 180,250 200,232 Z" />
      <P d="M186,262 C196,276 208,280 222,276 M182,284 C194,296 208,300 220,296" opacity={0.6} />
      {/* neck and head */}
      <P d="M200,232 C190,214 190,198 198,186 C204,176 202,166 196,160 C190,152 194,140 206,140 C218,140 222,152 216,162 C210,172 212,186 214,198 C216,212 214,224 208,236" />
      <P d="M216,150 L230,155 L216,158" />
      <C cx="208" cy="148" r="1.8" />
      <P d="M204,140 L196,122 M208,139 L208,119 M212,140 L222,123" />
      <C cx="196" cy="120" r="2.6" />
      <C cx="208" cy="116" r="2.6" />
      <C cx="223" cy="121" r="2.6" />
      {/* legs */}
      <P d="M194,326 L190,350 M182,354 L190,350 L196,356 M206,326 L210,350 M202,356 L210,350 L218,354" />
    </Svg>
  );
}

/* ─────────────────────────── Bengal tiger (face) ─────────────────────────── */
function TigerHalf() {
  return (
    <>
      <P d="M150,52 C120,50 92,58 74,76 C62,88 56,104 54,120 C44,128 36,142 38,158 C30,170 30,190 42,204 C46,222 60,238 80,248 C100,262 124,270 150,272" />
      <P d="M78,80 C68,60 70,40 86,34 C100,30 112,42 116,56" />
      <P d="M88,68 C84,56 88,46 96,45 C103,45 107,52 106,60" opacity={0.6} />
      <P d="M100,140 C108,128 124,126 136,136 C124,147 108,148 100,140 Z" />
      <P d="M119,131 C116,135 116,141 119,145 C122,141 122,135 119,131 Z" />
      <P d="M90,124 C104,110 126,110 140,122" opacity={0.7} />
      <P d="M141,148 C143,168 141,184 134,196 C138,205 145,208 150,208" />
      <P d="M150,208 V218 C144,229 131,231 121,224" />
      <P d="M150,218 C138,211 115,211 103,222 C97,233 101,245 114,247" opacity={0.75} />
      <P d="M124,240 C133,252 142,257 150,257" />
      <P d="M98,226 C80,221 60,221 40,228 M100,234 C80,234 62,239 46,248 M105,241 C89,247 74,256 60,267" opacity={0.6} />
      <C cx="112" cy="226" r="1.2" />
      <C cx="118" cy="233" r="1.2" />
      <C cx="110" cy="236" r="1.2" />
      <P d="M133,60 C135,73 139,84 145,92 M118,68 C122,81 129,92 139,99 M104,78 C110,88 118,96 128,102" />
      <P d="M70,108 C81,111 91,118 97,127" />
      <P d="M56,148 C69,150 82,157 90,168 M48,176 C63,176 77,182 86,193 M58,206 C71,204 84,208 93,217" />
      <P d="M82,252 C92,246 102,246 112,252" opacity={0.6} />
    </>
  );
}

export function Tiger(props: ArtProps) {
  return (
    <Svg viewBox="0 0 300 300" {...props}>
      <TigerHalf />
      <g transform="translate(300 0) scale(-1 1)">
        <TigerHalf />
      </g>
      <P d="M150,66 V100" />
      <P d="M142,198 C146,202 154,202 158,198" />
    </Svg>
  );
}

/* ─────────────────────────────── Palace ─────────────────────────────── */
export function Palace(props: ArtProps) {
  return (
    <Svg viewBox="0 0 400 300" {...props}>
      <P d="M30,284 H370 M40,292 H360" />
      <P d="M140,284 V160 C140,128 165,112 185,100 C193,95 198,88 200,78 C202,88 207,95 215,100 C235,112 260,128 260,160 V284" />
      <P d="M154,284 V164 C154,138 173,124 190,114 C195,110 199,105 200,96 C201,105 205,110 210,114 C227,124 246,138 246,164 V284" opacity={0.6} />
      <P d="M60,284 V204 C60,186 72,176 82,170 C87,167 89,162 90,156 C91,162 93,167 98,170 C108,176 120,186 120,204 V284" />
      <P d="M280,284 V204 C280,186 292,176 302,170 C307,167 309,162 310,156 C311,162 313,167 318,170 C328,176 340,186 340,204 V284" />
      <P d="M130,284 V146 H270 V284 M50,284 V190 H130 M270,190 H350 V284" opacity={0.7} />
      <P d="M126,70 H274 M132,62 H268" />
      <P d="M164,62 C160,36 186,22 200,10 C214,22 240,36 236,62" />
      <P d="M200,10 V0" />
      <C cx="200" cy="2" r="1.8" />
      <P d="M64,148 C64,128 78,120 90,110 C102,120 116,128 116,148 M58,150 H122" />
      <P d="M284,148 C284,128 298,120 310,110 C322,120 336,128 336,148 M278,150 H342" />
      <P d="M90,110 V100 M310,110 V100" />
      <P d="M178,210 C186,200 214,200 222,210 M170,240 H230" opacity={0.5} />
    </Svg>
  );
}

/* ─────────────────────────────── Spices ─────────────────────────────── */
export function Cardamom(props: ArtProps) {
  return (
    <Svg viewBox="0 0 80 140" {...props}>
      <P d="M40,8 C62,30 66,92 40,130 C14,92 18,30 40,8 Z" />
      <P d="M40,14 C48,46 48,96 40,124 M40,14 C32,46 32,96 40,124" opacity={0.6} />
      <P d="M40,8 C42,4 46,2 50,3" />
    </Svg>
  );
}

export function Cinnamon(props: ArtProps) {
  return (
    <Svg viewBox="0 0 180 70" {...props}>
      <P d="M20,22 L160,10 M24,52 L164,40" />
      <P d="M20,22 C8,24 6,48 24,52 C32,50 32,30 22,30 C16,32 18,44 24,44" />
      <P d="M160,10 C176,10 178,38 164,40" />
      <P d="M60,26 L62,42 M110,22 L112,38" opacity={0.5} />
    </Svg>
  );
}

export function StarAnise(props: ArtProps) {
  return (
    <Svg viewBox="0 0 120 120" {...props}>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45} 60 60)`}>
          <P d="M60,60 C52,44 54,22 60,10 C66,22 68,44 60,60 Z" />
          <C cx="60" cy="34" r="3" opacity={0.7} />
        </g>
      ))}
      <C cx="60" cy="60" r="4" />
    </Svg>
  );
}

export function Saffron(props: ArtProps) {
  return (
    <Svg viewBox="0 0 120 140" {...props}>
      <P d="M60,134 C58,100 40,70 22,30 M60,134 C62,96 62,60 60,18 M60,134 C64,100 82,68 100,34" />
      <P d="M22,30 C14,22 18,10 26,14 C30,18 28,26 22,30 Z" />
      <P d="M60,18 C54,8 62,0 66,8 C68,14 64,18 60,18 Z" />
      <P d="M100,34 C104,24 116,24 112,34 C110,38 104,38 100,34 Z" />
    </Svg>
  );
}

export function Chilli(props: ArtProps) {
  return (
    <Svg viewBox="0 0 160 80" {...props}>
      <P d="M28,28 C60,22 110,30 150,66 C112,52 64,50 30,44 C20,42 18,30 28,28 Z" />
      <P d="M28,30 C20,22 20,12 30,8 C34,6 40,8 42,12" />
      <P d="M22,34 C16,30 14,40 22,42" opacity={0.6} />
    </Svg>
  );
}

/* ─────────────────────────────── Paisley ─────────────────────────────── */
export function Paisley(props: ArtProps) {
  return (
    <Svg viewBox="0 0 120 170" {...props}>
      <P d="M60,164 C20,160 6,120 18,88 C30,56 70,52 86,30 C96,16 94,6 86,2 C110,12 118,46 108,82 C98,122 92,166 60,164 Z" />
      <P d="M60,148 C32,146 24,118 32,96 C40,74 70,70 84,52 C96,82 86,146 60,148 Z" opacity={0.65} />
      <C cx="58" cy="118" r="10" />
      <C cx="58" cy="118" r="4" />
      <P d="M44,96 C50,90 58,88 66,90 M38,138 C46,142 56,142 64,138" opacity={0.5} />
    </Svg>
  );
}

/* ─────────────────────────── Marigold bloom ─────────────────────────── */
export function Bloom(props: ArtProps) {
  return (
    <Svg viewBox="0 0 60 60" {...props}>
      {Array.from({ length: 8 }, (_, i) => (
        <P key={i} transform={`rotate(${i * 45} 30 30)`} d="M30,30 C25,22 26,12 30,6 C34,12 35,22 30,30 Z" />
      ))}
      <C cx="30" cy="30" r="4.5" />
    </Svg>
  );
}

/* ─────────────────────────── Mandala rosette ─────────────────────────── */
export function Rosette(props: ArtProps) {
  return (
    <Svg viewBox="0 0 200 200" {...props}>
      <C cx="100" cy="100" r="96" opacity={0.4} />
      <C cx="100" cy="100" r="78" opacity={0.6} />
      {Array.from({ length: 16 }, (_, i) => (
        <P key={`a${i}`} transform={`rotate(${i * 22.5} 100 100)`} d="M100,22 C110,36 110,52 100,62 C90,52 90,36 100,22 Z" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <P key={`b${i}`} transform={`rotate(${i * 45 + 22.5} 100 100)`} d="M100,62 C108,72 108,82 100,88 C92,82 92,72 100,62 Z" opacity={0.8} />
      ))}
      <C cx="100" cy="100" r="12" />
      <C cx="100" cy="100" r="4" />
    </Svg>
  );
}

/* ─────────────────────────── Ornamental divider ─────────────────────────── */
export function Divider(props: ArtProps) {
  return (
    <Svg viewBox="0 0 240 24" {...props}>
      <P d="M0,12 H92 M148,12 H240" opacity={0.6} />
      <P d="M120,2 L130,12 L120,22 L110,12 Z" />
      <P d="M108,12 C102,4 94,6 94,12 C94,18 102,20 108,12 M132,12 C138,4 146,6 146,12 C146,18 138,20 132,12" />
      <C cx="120" cy="12" r="1.8" />
    </Svg>
  );
}

/* ─────────────────────────── Leaf sprig (for vines) ─────────────────────────── */
export function Sprig(props: ArtProps) {
  return (
    <Svg viewBox="0 0 120 160" {...props}>
      <P d="M60,158 C58,120 62,80 60,10" />
      {[30, 60, 90, 120].map((y, i) => (
        <g key={y}>
          <P d={`M60,${y + 20} C${40 - i * 2},${y + 14} ${28 - i},${y} ${30 - i},${y - 10} C${44},${y - 4} ${56},${y + 6} 60,${y + 20}`} />
          <P d={`M60,${y + 8} C${80 + i * 2},${y + 2} ${92 + i},${y - 12} ${90 + i},${y - 22} C${76},${y - 16} ${64},${y - 6} 60,${y + 8}`} />
        </g>
      ))}
      <P d="M60,10 C54,4 56,-2 60,0 C64,-2 66,4 60,10 Z" />
    </Svg>
  );
}
