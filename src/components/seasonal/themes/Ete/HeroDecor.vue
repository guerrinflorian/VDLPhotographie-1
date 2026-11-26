<template>
  <!-- Palmes dans le coin gauche, soleil au trait doré à droite, tournesols et vagues fines en pied -->
  <div class="ete-hero" aria-hidden="true">
    <!-- palmes -->
    <svg class="ete-hero__palm" viewBox="0 0 340 260">
      <g v-for="(f, fi) in fronds" :key="fi">
        <path :d="f.stem" fill="none" stroke="#2A6B5C" stroke-width="2.2" stroke-linecap="round" />
        <path v-for="(l, li) in f.leaflets" :key="li" :d="l.d" :fill="l.c" fill-opacity="0.92" />
      </g>
    </svg>

    <!-- soleil -->
    <svg class="ete-hero__sun" viewBox="-100 -100 200 200">
      <defs>
        <radialGradient id="ete-hero-sun" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#FBE2A0" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#E0A43B" stop-opacity="0.45" />
        </radialGradient>
      </defs>
      <g class="ete-hero__rays" stroke="#E0A43B" stroke-linecap="round" fill="none">
        <line
          v-for="r in rays"
          :key="r.a"
          x1="0" :y1="-r.from" x2="0" :y2="-r.to"
          :stroke-width="r.long ? 2 : 1.4"
          :stroke-opacity="r.long ? 0.9 : 0.65"
          :transform="`rotate(${r.a})`"
        />
        <circle r="74" stroke-width="1" stroke-opacity="0.55" stroke-dasharray="1 6" />
      </g>
      <circle r="27" fill="url(#ete-hero-sun)" stroke="#E0A43B" stroke-width="1.8" />
      <circle r="21" fill="none" stroke="#C08726" stroke-opacity="0.5" stroke-width="0.7" />
    </svg>

    <!-- tournesols -->
    <svg v-for="s in sunflowers" :key="s.k" :class="['ete-hero__sunflower', `ete-hero__sunflower--${s.k}`]" viewBox="-56 -56 112 112">
      <defs>
        <linearGradient :id="`ete-hero-petal-${s.k}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F6CF72" />
          <stop offset="100%" stop-color="#E0A43B" />
        </linearGradient>
        <radialGradient :id="`ete-hero-core-${s.k}`" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#8A6238" />
          <stop offset="100%" stop-color="#4E3320" />
        </radialGradient>
      </defs>
      <g :style="{ animationDelay: s.delay + 's' }" class="ete-hero__sway">
        <path v-for="a in petalsBack" :key="'b' + a" :d="petal" :transform="`rotate(${a}) scale(0.88)`" fill="#C08726" fill-opacity="0.85" />
        <path v-for="a in petalsFront" :key="'f' + a" :d="petal" :transform="`rotate(${a})`" :fill="`url(#ete-hero-petal-${s.k})`" />
        <circle r="16" :fill="`url(#ete-hero-core-${s.k})`" />
        <circle v-for="(d, i) in seeds" :key="'d' + i" :cx="d.x" :cy="d.y" r="0.9" fill="#E6BE6E" fill-opacity="0.55" />
      </g>
    </svg>

    <!-- vagues fines en bas -->
    <div class="ete-hero__sea">
      <svg v-for="(w, i) in waves" :key="i" class="ete-hero__wave" :style="{ animationDuration: w.dur + 's' }" viewBox="0 0 2000 60" preserveAspectRatio="none">
        <path :d="w.fill" :fill="w.color" :fill-opacity="w.fillOpacity" />
        <path :d="w.line" fill="none" :stroke="w.color" :stroke-opacity="w.opacity" stroke-width="1.2" vector-effect="non-scaling-stroke" />
      </svg>
    </div>

    <!-- éclats de soleil -->
    <svg
      v-for="(s, i) in glints"
      :key="'g' + i"
      class="ete-hero__glint"
      :style="{ left: s.x + '%', top: s.y + '%', width: s.size + 'px', animationDelay: s.delay + 's' }"
      viewBox="0 0 24 24"
    >
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#E0A43B" />
    </svg>
  </div>
</template>

<script>
const GREENS = ['#1F6F5F', '#2A8070', '#3B9482', '#2F7A6B', '#4DA595', '#1F4E5A']

// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const r1 = n => Math.round(n * 10) / 10

// Palme : nervure courbe + folioles en fuseau qui retombent
function makeFrond(p0, p1, p2, seed, size) {
  const rand = rng(seed)
  const leaflets = []
  const steps = 22
  for (let i = 2; i <= steps; i++) {
    const t = i / steps
    const mt = 1 - t
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
    const tx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
    const ty = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
    const a = Math.atan2(ty, tx)
    const len = size * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12)) * (0.85 + rand() * 0.3)
    ;[-1, 1].forEach(side => {
      const ang = a + side * (0.72 + rand() * 0.2)
      const ex = x + Math.cos(ang) * len
      const ey = y + Math.sin(ang) * len + len * 0.22
      const dx = ex - x
      const dy = ey - y
      const dist = Math.hypot(dx, dy) || 1
      const w = dist * 0.12
      const nx = (-dy / dist) * w
      const ny = (dx / dist) * w
      const mx = (x + ex) / 2
      const my = (y + ey) / 2
      leaflets.push({
        d: `M${r1(x)} ${r1(y)} Q${r1(mx + nx)} ${r1(my + ny)} ${r1(ex)} ${r1(ey)} Q${r1(mx - nx)} ${r1(my - ny)} ${r1(x)} ${r1(y)} Z`,
        c: GREENS[Math.floor(rand() * GREENS.length)],
      })
    })
  }
  return { stem: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`, leaflets }
}

// Vague périodique (période = per) sur 2000 unités : la translation de -50 % boucle sans raccord
function wave(y, amp, per, bottom) {
  const half = per / 2
  let d = `M0 ${y} Q${half / 2} ${y - amp} ${half} ${y}`
  for (let i = 2; i <= 2000 / half; i++) d += ` T${i * half} ${y}`
  return { line: d, fill: `${d} L2000 ${bottom} L0 ${bottom} Z` }
}

function makeSeeds() {
  const out = []
  for (let n = 1; n <= 36; n++) {
    const r = 2.3 * Math.sqrt(n)
    const a = n * 2.39996
    out.push({ x: r1(Math.cos(a) * r), y: r1(Math.sin(a) * r) })
  }
  return out
}

export default {
  name: 'EteHeroDecor',
  data() {
    const w1 = wave(26, 14, 500, 60)
    const w2 = wave(38, 9, 250, 60)
    return {
      fronds: [
        makeFrond([-10, 18], [140, -4], [310, 84], 11, 34),
        makeFrond([-10, 78], [90, 66], [200, 168], 23, 30),
        makeFrond([-10, 140], [60, 150], [128, 218], 37, 22),
      ],
      rays: Array.from({ length: 24 }, (_, i) => ({
        a: i * 15,
        long: i % 2 === 0,
        from: 36,
        to: i % 2 === 0 ? 62 : 50,
      })),
      petal: 'M0 -14 C6 -22 5 -42 0 -52 C-5 -42 -6 -22 0 -14 Z',
      petalsBack: Array.from({ length: 16 }, (_, i) => i * 22.5 + 11),
      petalsFront: Array.from({ length: 16 }, (_, i) => i * 22.5),
      seeds: makeSeeds(),
      sunflowers: [
        { k: 'right', delay: 0 },
        { k: 'left', delay: 1.6 },
      ],
      waves: [
        { ...w1, color: '#5FB7B2', fillOpacity: 0.1, opacity: 0.75, dur: 36 },
        { ...w2, color: '#E0A43B', fillOpacity: 0, opacity: 0.55, dur: 52 },
      ],
      glints: [
        { x: 30, y: 12, size: 11, delay: 0 },
        { x: 94, y: 48, size: 13, delay: 1.1 },
        { x: 5, y: 56, size: 10, delay: 1.9 },
        { x: 40, y: 70, size: 9, delay: 0.6 },
        { x: 66, y: 10, size: 10, delay: 2.4 },
      ],
    }
  },
}
</script>

<style scoped>
.ete-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.ete-hero__palm {
  position: absolute;
  top: 0;
  left: 0;
  width: clamp(170px, 26vw, 340px);
  height: auto;
  filter: drop-shadow(0 6px 8px rgba(31, 78, 90, 0.18));
  animation: ete-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.ete-hero__sun {
  --s: clamp(150px, 22vw, 260px);
  position: absolute;
  width: var(--s);
  height: var(--s);
  top: calc(var(--s) * -0.25);
  right: calc(var(--s) * -0.18);
  animation: ete-hero-fade 1.4s ease-out both;
}
.ete-hero__rays {
  animation: ete-hero-spin 90s linear infinite;
}
.ete-hero__sunflower {
  position: absolute;
  width: clamp(76px, 10vw, 132px);
  height: auto;
  bottom: clamp(26px, 5vw, 60px);
  filter: drop-shadow(0 4px 5px rgba(122, 82, 20, 0.22));
}
.ete-hero__sunflower--right { right: clamp(10px, 2.4vw, 36px); }
.ete-hero__sunflower--left { left: clamp(10px, 2.4vw, 36px); width: clamp(56px, 7vw, 92px); transform: rotate(-14deg); }
.ete-hero__sway {
  transform-origin: 0 0;
  animation: ete-hero-sway 6s ease-in-out infinite;
}
.ete-hero__sea {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: clamp(34px, 6vw, 70px);
  overflow: hidden;
}
.ete-hero__wave {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200%;
  height: 100%;
  animation: ete-hero-drift linear infinite;
}
.ete-hero__glint {
  position: absolute;
  opacity: 0;
  animation: ete-hero-glint 3.4s ease-in-out infinite;
}

@keyframes ete-hero-in {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: none; }
}
@keyframes ete-hero-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes ete-hero-spin {
  to { transform: rotate(360deg); }
}
@keyframes ete-hero-sway {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@keyframes ete-hero-drift {
  to { transform: translateX(-50%); }
}
@keyframes ete-hero-glint {
  0%, 100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
  50% { opacity: 0.85; transform: scale(1) rotate(45deg); }
}
@media (max-width: 640px) {
  .ete-hero__sunflower--left { display: none; }
  .ete-hero__glint:nth-last-child(n + 4) { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ete-hero__palm, .ete-hero__sun, .ete-hero__rays, .ete-hero__sway, .ete-hero__wave, .ete-hero__glint { animation: none; }
  .ete-hero__glint { opacity: 0.6; }
}
</style>
