<template>
  <!-- Branches givrées dans les coins du hero, cristaux de glace et flocons géométriques sur les bords -->
  <div class="hiver-hero" aria-hidden="true">
    <svg
      v-for="side in ['left', 'right']"
      :key="side"
      :class="['hiver-hero__corner', `hiver-hero__corner--${side}`]"
      viewBox="0 0 340 260"
      focusable="false"
    >
      <g v-for="(br, bi) in branches" :key="bi">
        <!-- halo de givre sous la branche -->
        <path :d="br.halo" fill="none" stroke="#DCE8F1" stroke-width="4.2" stroke-linecap="round" stroke-opacity="0.75" />
        <!-- branche et ramilles -->
        <path :d="br.stem" fill="none" stroke="#6F8DA6" stroke-width="2.2" stroke-linecap="round" />
        <path :d="br.twigs" fill="none" stroke="#7C9CB4" stroke-width="1.3" stroke-linecap="round" />
        <path :d="br.subs" fill="none" stroke="#8FB0C8" stroke-width="0.9" stroke-linecap="round" />
        <!-- cristaux au bout des ramilles -->
        <path
          v-for="(t, ti) in br.tips"
          :key="'t' + ti"
          :d="`M${t.x} ${t.y - t.r} L${t.x + t.r * 0.7} ${t.y} L${t.x} ${t.y + t.r} L${t.x - t.r * 0.7} ${t.y} Z`"
          fill="#fff"
          stroke="#7C9CB4"
          stroke-width="0.7"
        />
      </g>
    </svg>

    <!-- flocons géométriques -->
    <svg
      v-for="(s, i) in flakes"
      :key="'s' + i"
      :class="['hiver-flake', { 'hide-sm': s.hideSm }]"
      :style="{ left: s.x + '%', top: s.y + '%', width: s.size + 'px', height: s.size + 'px', '--spin': s.spin + 's', animationDelay: s.delay + 's' }"
      viewBox="-20 -20 40 40"
      focusable="false"
    >
      <g fill="none" stroke="#7C9CB4" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
        <g v-for="a in [0, 60, 120]" :key="a" :transform="`rotate(${a})`">
          <line x1="0" y1="-17" x2="0" y2="17" />
          <path d="M-4 -12.5 L0 -8.5 L4 -12.5 M-4 12.5 L0 8.5 L4 12.5" />
          <path d="M-2.6 -5 L0 -2.6 L2.6 -5 M-2.6 5 L0 2.6 L2.6 5" stroke-width="0.8" />
        </g>
        <circle r="2.2" fill="#EAF2F8" />
      </g>
    </svg>
  </div>
</template>

<script>
// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const f = n => Math.round(n * 10) / 10
const seg = (x1, y1, x2, y2) => `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`

// Branche givrée : tige courbe, ramilles alternées, sous-ramilles et cristaux
function makeBranch(p0, p1, p2, seed, twigLen) {
  const rand = rng(seed)
  const stemPts = []
  let twigs = ''
  let subs = ''
  const tips = []
  const steps = 10
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const mt = 1 - t
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
    stemPts.push([x, y])
    if (i < 2 || i === steps) continue
    const tx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
    const ty = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
    const a = Math.atan2(ty, tx)
    const side = i % 2 ? 1 : -1
    const len = twigLen * (1 - t * 0.45) * (0.8 + rand() * 0.4)
    const ang = a + side * (0.6 + rand() * 0.35)
    const ex = x + Math.cos(ang) * len
    const ey = y + Math.sin(ang) * len
    twigs += seg(x, y, ex, ey)
    tips.push({ x: f(ex), y: f(ey), r: f(2 + rand() * 1.2) })
    // sous-ramille à mi-longueur
    const mx = x + Math.cos(ang) * len * 0.55
    const my = y + Math.sin(ang) * len * 0.55
    const sa = ang - side * (0.7 + rand() * 0.3)
    const sl = len * 0.42
    subs += seg(mx, my, mx + Math.cos(sa) * sl, my + Math.sin(sa) * sl)
  }
  // petite fourche au bout de la tige
  const [ex, ey] = stemPts[steps]
  const [bx, by] = stemPts[steps - 1]
  const ea = Math.atan2(ey - by, ex - bx)
  ;[-0.5, 0.5].forEach(o => {
    const fx = ex + Math.cos(ea + o) * twigLen * 0.5
    const fy = ey + Math.sin(ea + o) * twigLen * 0.5
    twigs += seg(ex, ey, fx, fy)
    tips.push({ x: f(fx), y: f(fy), r: 2.2 })
  })
  const stem = 'M' + stemPts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L')
  return { stem, twigs, subs, tips, halo: stem + twigs + subs }
}

export default {
  name: 'HiverHeroDecor',
  data() {
    return {
      branches: [
        makeBranch([-10, 18], [130, 40], [300, 20], 13, 24),
        makeBranch([-10, 76], [70, 76], [168, 124], 29, 20),
        makeBranch([60, -10], [110, 40], [196, 52], 43, 17),
      ],
      flakes: [
        { x: 5, y: 62, size: 30, spin: 60, delay: 0 },
        { x: 3, y: 84, size: 18, spin: 45, delay: 1.2 },
        { x: 14, y: 78, size: 12, spin: 50, delay: 2.1, hideSm: true },
        { x: 94, y: 60, size: 26, spin: 55, delay: 0.6 },
        { x: 96, y: 86, size: 16, spin: 48, delay: 1.7 },
        { x: 85, y: 76, size: 12, spin: 52, delay: 0.9, hideSm: true },
        { x: 26, y: 12, size: 11, spin: 44, delay: 1.4, hideSm: true },
        { x: 74, y: 14, size: 13, spin: 58, delay: 2.4, hideSm: true },
      ],
    }
  },
}
</script>

<style scoped>
.hiver-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.hiver-hero__corner {
  position: absolute;
  top: 0;
  width: clamp(170px, 26vw, 340px);
  height: auto;
  filter: drop-shadow(0 3px 5px rgba(94, 127, 152, 0.18));
  animation: hiver-corner-in 1.2s cubic-bezier(.2, .7, .2, 1) both;
}
.hiver-hero__corner--left { left: 0; }
.hiver-hero__corner--right { right: 0; transform: scaleX(-1); animation-name: hiver-corner-in-right; }

.hiver-flake {
  position: absolute;
  opacity: 0.55;
  animation: hiver-turn var(--spin, 50s) linear infinite, hiver-glint 5s ease-in-out infinite;
}

@keyframes hiver-turn {
  to { transform: rotate(360deg); }
}
@keyframes hiver-glint {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.7; }
}
@keyframes hiver-corner-in {
  from { opacity: 0; transform: translateY(-22px); }
  to { opacity: 1; transform: none; }
}
@keyframes hiver-corner-in-right {
  from { opacity: 0; transform: scaleX(-1) translateY(-22px); }
  to { opacity: 1; transform: scaleX(-1); }
}
@media (max-width: 640px) {
  .hide-sm { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hiver-hero__corner, .hiver-flake { animation: none; }
  .hiver-flake { opacity: 0.5; }
}
</style>
