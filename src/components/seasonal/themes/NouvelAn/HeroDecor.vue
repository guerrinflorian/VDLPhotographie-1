<template>
  <!-- Feux d'artifice en traits dorés, serpentins et confettis dans les coins du hero, étoiles scintillantes sur les bords -->
  <div class="nouvelan-hero" aria-hidden="true">
    <svg
      v-for="side in ['left', 'right']"
      :key="side"
      :class="['nouvelan-hero__corner', `nouvelan-hero__corner--${side}`]"
      viewBox="0 0 340 300"
      focusable="false"
    >
      <defs>
        <linearGradient :id="`nouvelan-hero-${side}-ribbon`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E9C46A" />
          <stop offset="100%" stop-color="#B8913F" stop-opacity="0.55" />
        </linearGradient>
      </defs>

      <!-- serpentins suspendus au bord supérieur -->
      <path
        v-for="(r, i) in ribbons"
        :key="'r' + i"
        :d="r.d"
        fill="none"
        :stroke="r.light ? '#E9C46A' : `url(#nouvelan-hero-${side}-ribbon)`"
        :stroke-width="r.w"
        stroke-linecap="round"
        stroke-linejoin="round"
        :stroke-opacity="r.o"
      />

      <!-- éclats de feu d'artifice -->
      <g
        v-for="(b, bi) in bursts"
        :key="'b' + bi"
        class="nouvelan-burst"
        :style="{ animationDelay: b.delay + 's', animationDuration: b.dur + 's' }"
      >
        <g stroke-linecap="round" fill="none">
          <path
            v-for="(ray, ri) in b.rays"
            :key="ri"
            :d="ray.d"
            :stroke="ray.long ? '#B8913F' : '#D9B25A'"
            :stroke-width="ray.long ? 1.5 : 1"
          />
        </g>
        <circle v-for="(ray, ri) in b.rays" :key="'d' + ri" :cx="ray.ex" :cy="ray.ey" :r="ray.long ? 2 : 1.3" :fill="ray.long ? '#E9C46A' : '#B8913F'" />
        <circle :cx="b.cx" :cy="b.cy" r="2.4" fill="#E9C46A" />
      </g>

      <!-- confettis -->
      <g class="nouvelan-confetti">
        <template v-for="(c, i) in confetti">
          <rect
            v-if="c.shape === 'rect'"
            :key="'c' + i"
            :x="c.x - 3.5" :y="c.y - 1.2" width="7" height="2.4" rx="0.6"
            :transform="`rotate(${c.r} ${c.x} ${c.y})`"
            :fill="c.color" :fill-opacity="c.o"
          />
          <circle v-else :key="'c' + i" :cx="c.x" :cy="c.y" :r="c.s" :fill="c.color" :fill-opacity="c.o" />
        </template>
      </g>
    </svg>

    <!-- étoiles sur les bords -->
    <svg
      v-for="(s, i) in stars"
      :key="'s' + i"
      :class="['nouvelan-star', { 'hide-sm': s.hideSm }]"
      :style="{ left: s.x + '%', top: s.y + '%', width: s.size + 'px', animationDelay: s.delay + 's' }"
      viewBox="0 0 24 24"
      focusable="false"
    >
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#D4AC55" />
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

// Éclat de feu d'artifice : rayons alternés longs / courts, un point doré au bout
function makeBurst(cx, cy, R, n, delay, dur) {
  const rays = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    const long = i % 2 === 0
    const r1 = R * 0.2
    const r2 = long ? R : R * 0.62
    const ex = cx + Math.cos(a) * r2
    const ey = cy + Math.sin(a) * r2
    rays.push({
      long,
      ex: f(ex),
      ey: f(ey),
      d: `M${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a) * (r2 - 4))} ${f(cy + Math.sin(a) * (r2 - 4))}`,
    })
  }
  return { cx, cy, rays, delay, dur }
}

// Serpentin ondulant qui descend depuis le bord haut
function makeRibbon(x0, len, amp, waves, w, o, light, phase) {
  const pts = []
  const steps = 48
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = -6 + len * t
    const x = x0 + amp * Math.sin(t * waves * Math.PI * 2 + phase) * (1 - t * 0.55) + t * 14
    pts.push(`${f(x)} ${f(y)}`)
  }
  return { d: 'M' + pts.join(' L'), w, o, light }
}

function makeConfetti(seed) {
  const rand = rng(seed)
  const colors = ['#E9C46A', '#B8913F', '#D9C08A', '#2A2A48']
  const out = []
  for (let i = 0; i < 22; i++) {
    // zone dense près du coin haut-gauche, qui s'éclaircit vers le centre
    const x = 8 + Math.pow(rand(), 1.4) * 320
    const y = 8 + Math.pow(rand(), 1.6) * 270
    out.push({
      shape: rand() > 0.45 ? 'rect' : 'circle',
      x: f(x),
      y: f(y),
      r: f(rand() * 180),
      s: f(1.2 + rand() * 1.4),
      color: colors[Math.floor(rand() * colors.length)],
      o: f(0.55 + rand() * 0.4),
    })
  }
  return out
}

export default {
  name: 'NouvelAnHeroDecor',
  data() {
    return {
      bursts: [
        makeBurst(118, 112, 84, 20, 0, 7),
        makeBurst(258, 205, 36, 14, 2.6, 7),
        makeBurst(36, 236, 28, 12, 4.4, 7),
      ],
      ribbons: [
        makeRibbon(34, 170, 9, 3.2, 2.2, 0.9, false, 0),
        makeRibbon(236, 120, 7, 2.6, 1.8, 0.75, true, 1.4),
        makeRibbon(300, 60, 5, 1.6, 1.6, 0.6, false, 0.6),
      ],
      confetti: makeConfetti(2027),
      stars: [
        { x: 4, y: 52, size: 14, delay: 0 },
        { x: 10, y: 74, size: 10, delay: 1.3 },
        { x: 96, y: 58, size: 14, delay: 0.7 },
        { x: 90, y: 80, size: 10, delay: 1.9 },
        { x: 24, y: 8, size: 9, delay: 2.2, hideSm: true },
        { x: 76, y: 10, size: 9, delay: 0.4, hideSm: true },
        { x: 3, y: 90, size: 9, delay: 1.6 },
        { x: 97, y: 92, size: 11, delay: 0.2 },
      ],
    }
  },
}
</script>

<style scoped>
.nouvelan-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.nouvelan-hero__corner {
  position: absolute;
  top: 0;
  width: clamp(160px, 26vw, 340px);
  height: auto;
  animation: nouvelan-corner-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.nouvelan-hero__corner--left { left: 0; }
.nouvelan-hero__corner--right { right: 0; transform: scaleX(-1); animation-name: nouvelan-corner-in-right; }

.nouvelan-burst {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: nouvelan-bloom 7s ease-out infinite;
}
.nouvelan-confetti {
  animation: nouvelan-drift 6s ease-in-out infinite alternate;
}
.nouvelan-star {
  position: absolute;
  opacity: 0;
  animation: nouvelan-sparkle 3.4s ease-in-out infinite;
}

/* éclosion : le feu d'artifice s'ouvre, reste un instant, puis s'estompe */
@keyframes nouvelan-bloom {
  0% { opacity: 0; transform: scale(0.55); }
  14% { opacity: 0.95; transform: scale(1); }
  55% { opacity: 0.8; transform: scale(1.05); }
  80%, 100% { opacity: 0; transform: scale(1.1); }
}
@keyframes nouvelan-drift {
  from { transform: translateY(0); }
  to { transform: translateY(6px); }
}
@keyframes nouvelan-sparkle {
  0%, 100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
  50% { opacity: 0.85; transform: scale(1) rotate(45deg); }
}
@keyframes nouvelan-corner-in {
  from { opacity: 0; transform: translateY(-24px); }
  to { opacity: 1; transform: none; }
}
@keyframes nouvelan-corner-in-right {
  from { opacity: 0; transform: scaleX(-1) translateY(-24px); }
  to { opacity: 1; transform: scaleX(-1); }
}
@media (max-width: 640px) {
  .hide-sm { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nouvelan-hero__corner, .nouvelan-confetti, .nouvelan-star { animation: none; }
  .nouvelan-burst { animation: none; opacity: 0.7; }
  .nouvelan-star { opacity: 0.7; }
}
</style>
