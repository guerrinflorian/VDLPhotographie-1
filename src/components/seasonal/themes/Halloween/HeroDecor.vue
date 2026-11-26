<template>
  <!-- Toile d'araignée en haut à gauche, lune et chauves-souris en haut à droite, citrouilles dans les coins bas -->
  <div class="halloween-hero" aria-hidden="true">
    <!-- toile d'araignée -->
    <svg class="halloween-hero__web" viewBox="0 0 200 200">
      <g fill="none" stroke="#5F4B78" stroke-linecap="round">
        <path v-for="(r, i) in web.rays" :key="'r' + i" :d="r" stroke-width="0.9" stroke-opacity="0.38" />
        <path v-for="(a, i) in web.arcs" :key="'a' + i" :d="a" stroke-width="0.8" stroke-opacity="0.3" />
      </g>
      <circle v-for="(d, i) in web.dews" :key="'d' + i" :cx="d[0]" :cy="d[1]" r="1.6" fill="#B48AD8" fill-opacity="0.65" />
    </svg>

    <!-- lune, étoiles et chauves-souris -->
    <svg class="halloween-hero__sky" viewBox="0 0 340 230">
      <defs>
        <radialGradient id="halloween-hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F6DFA0" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#F6DFA0" stop-opacity="0" />
        </radialGradient>
        <mask id="halloween-hero-cut">
          <rect x="0" y="0" width="340" height="230" fill="#fff" />
          <circle cx="268" cy="62" r="31" fill="#000" />
        </mask>
        <linearGradient id="halloween-hero-moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F8E6AE" />
          <stop offset="100%" stop-color="#E3BB5E" />
        </linearGradient>
      </defs>
      <circle cx="250" cy="74" r="74" fill="url(#halloween-hero-glow)" />
      <circle cx="250" cy="74" r="36" fill="url(#halloween-hero-moon)" mask="url(#halloween-hero-cut)" />

      <path
        v-for="(s, i) in stars"
        :key="'s' + i"
        class="halloween-hero__star"
        :transform="`translate(${s.x} ${s.y}) scale(${s.s})`"
        :style="{ animationDelay: s.delay + 's' }"
        d="M0 -6 C0.5 -2.4 2.4 -0.5 6 0 C2.4 0.5 0.5 2.4 0 6 C-0.5 2.4 -2.4 0.5 -6 0 C-2.4 -0.5 -0.5 -2.4 0 -6 Z"
        fill="#8E5DB8"
      />

      <g v-for="(b, i) in bats" :key="'b' + i" :transform="`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`">
        <g class="halloween-hero__bat" :style="{ animationDelay: b.delay + 's' }">
          <g v-for="m in [1, -1]" :key="m" :transform="`scale(${m} 1)`">
            <g class="halloween-hero__wing" :style="{ animationDelay: b.delay + 's', animationDuration: b.flap + 's' }">
              <path d="M1 0 C5 -6 13 -9 23 -6 C20 -4 19 -1 20 2 C17 0 14 1 13 4.5 C11 2.5 8 2.5 6 5.5 C4.5 3.5 2.5 2.5 1 3.5 Z" fill="#2B1D3A" />
            </g>
          </g>
          <ellipse cx="0" cy="1.5" rx="2.8" ry="4.6" fill="#2B1D3A" />
          <circle cx="0" cy="-3.6" r="2.5" fill="#2B1D3A" />
          <path d="M-2.2 -5 L-2.8 -9 L-0.3 -6.4 Z M2.2 -5 L2.8 -9 L0.3 -6.4 Z" fill="#2B1D3A" />
        </g>
      </g>
    </svg>

    <!-- citrouilles : bas gauche et bas droit -->
    <div v-for="side in ['left', 'right']" :key="side" :class="['halloween-hero__patch', `halloween-hero__patch--${side}`]">
      <svg :viewBox="side === 'left' ? '0 0 300 150' : '0 0 260 140'" class="halloween-hero__patch-svg">
        <defs>
          <radialGradient v-for="g in gradients" :id="`halloween-hero-${side}-${g.id}`" :key="g.id" cx="40%" cy="30%" r="80%">
            <stop offset="0%" :stop-color="g.a" />
            <stop offset="55%" :stop-color="g.b" />
            <stop offset="100%" :stop-color="g.c" />
          </radialGradient>
        </defs>

        <g v-for="(p, i) in pumpkins[side]" :key="i" :transform="`translate(${p.x} ${p.y}) rotate(${p.tilt}) scale(${p.s})`">
          <!-- ombre portée -->
          <ellipse cx="0" cy="1" rx="38" ry="4" fill="#2B1D3A" fill-opacity="0.12" />
          <!-- lobes -->
          <g :fill="`url(#halloween-hero-${side}-${p.g})`" :stroke="p.line" stroke-opacity="0.55" stroke-width="0.9">
            <ellipse cx="-27" cy="-22" rx="12" ry="18" />
            <ellipse cx="27" cy="-22" rx="12" ry="18" />
            <ellipse cx="-15" cy="-25" rx="17" ry="23" />
            <ellipse cx="15" cy="-25" rx="17" ry="23" />
            <ellipse cx="0" cy="-26" rx="16" ry="25" />
          </g>
          <!-- tige et vrille -->
          <path d="M-4.5 -49 C-5 -57 -2 -62 3 -64 L7.5 -60.5 C4.5 -58 4 -54 5 -49 Z" :fill="p.stem" />
          <path d="M5 -52 C12 -56 18 -52 15 -46 C13 -42 8 -44 10 -48" fill="none" stroke="#7A8F4E" stroke-width="1.2" stroke-linecap="round" />
          <!-- visage lumineux -->
          <g v-if="p.face" class="halloween-hero__face">
            <path d="M-17 -33 L-8 -33 L-12.5 -42 Z M8 -33 L17 -33 L12.5 -42 Z" fill="#FFE3A0" />
            <path d="M-19 -22 Q0 -8 19 -22 Q14 -18 10 -19 L6 -15 L2 -19 L-2 -19 L-6 -15 L-10 -19 Q-14 -18 -19 -22 Z" fill="#FFE3A0" />
          </g>
        </g>

        <!-- petites feuilles de vigne -->
        <g v-for="(v, i) in vines[side]" :key="'v' + i" :transform="`translate(${v.x} ${v.y}) rotate(${v.r})`">
          <path d="M0 0 C6 -4 14 -3 18 2 C12 6 4 5 0 0 Z" fill="#7A8F4E" fill-opacity="0.85" />
          <path d="M0 0 L16 1.5" stroke="#4E5F30" stroke-opacity="0.5" stroke-width="0.7" />
        </g>
      </svg>
    </div>
  </div>
</template>

<script>
// Toile : 7 fils du coin (0°→90°) et des anneaux dont les arcs s'affaissent vers le coin
function makeWeb() {
  const R = [30, 54, 80, 108, 140, 174]
  const angles = [0, 1, 2, 3, 4, 5, 6].map(i => (i * Math.PI) / 12)
  const pt = (r, a) => [Math.round(r * Math.cos(a) * 10) / 10, Math.round(r * Math.sin(a) * 10) / 10]
  const rays = angles.map(a => {
    const [x, y] = pt(180, a)
    return `M0 0 L${x} ${y}`
  })
  const arcs = []
  R.forEach(r => {
    for (let i = 0; i < angles.length - 1; i++) {
      const [x1, y1] = pt(r, angles[i])
      const [x2, y2] = pt(r, angles[i + 1])
      const [cx, cy] = pt(r * 0.86, (angles[i] + angles[i + 1]) / 2)
      arcs.push(`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`)
    }
  })
  const dews = [pt(54 * 0.9, angles[2] + 0.12), pt(108 * 0.9, angles[4] + 0.1), pt(140 * 0.9, angles[1] + 0.12)]
  return { rays, arcs, dews }
}

export default {
  name: 'HalloweenHeroDecor',
  data() {
    return {
      web: makeWeb(),
      stars: [
        { x: 160, y: 40, s: 1.1, delay: 0 },
        { x: 190, y: 150, s: 0.8, delay: 1.2 },
        { x: 322, y: 130, s: 1, delay: 0.6 },
        { x: 126, y: 100, s: 0.7, delay: 1.8 },
        { x: 312, y: 20, s: 0.7, delay: 2.2 },
      ],
      bats: [
        { x: 190, y: 100, r: -8, s: 1, delay: 0, flap: 0.9 },
        { x: 296, y: 148, r: 10, s: 0.75, delay: 0.5, flap: 0.8 },
        { x: 138, y: 168, r: -14, s: 0.55, delay: 0.9, flap: 0.7 },
      ],
      gradients: [
        { id: 'orange', a: '#F6A956', b: '#E07B24', c: '#B65B10' },
        { id: 'pale', a: '#FBEBDD', b: '#EBCDB0', c: '#C9A584' },
        { id: 'violet', a: '#B48AD8', b: '#8E5DB8', c: '#5E3787' },
      ],
      pumpkins: {
        left: [
          { x: 150, y: 146, s: 0.78, tilt: 4, g: 'pale', line: '#9C7A58', stem: '#6B5A78', face: false },
          { x: 62, y: 146, s: 1.2, tilt: -3, g: 'orange', line: '#9A4A0C', stem: '#5C4A2E', face: true },
          { x: 222, y: 148, s: 0.55, tilt: -6, g: 'violet', line: '#3F2262', stem: '#4E3B2A', face: false },
        ],
        right: [
          { x: 190, y: 138, s: 0.95, tilt: 3, g: 'orange', line: '#9A4A0C', stem: '#5C4A2E', face: false },
          { x: 100, y: 140, s: 0.7, tilt: -5, g: 'violet', line: '#3F2262', stem: '#4E3B2A', face: false },
          { x: 38, y: 142, s: 0.5, tilt: 4, g: 'pale', line: '#9C7A58', stem: '#6B5A78', face: false },
        ],
      },
      vines: {
        left: [{ x: 108, y: 140, r: -20 }, { x: 192, y: 144, r: 160 }],
        right: [{ x: 142, y: 134, r: -15 }, { x: 62, y: 136, r: 170 }],
      },
    }
  },
}
</script>

<style scoped>
.halloween-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.halloween-hero__web {
  position: absolute;
  top: 0;
  left: 0;
  width: clamp(110px, 16vw, 210px);
  height: auto;
  animation: halloween-hero-fade 1.4s ease-out both;
}
.halloween-hero__sky {
  position: absolute;
  top: 0;
  right: 0;
  width: clamp(170px, 26vw, 340px);
  height: auto;
  animation: halloween-hero-fade 1.4s ease-out 0.2s both;
}
.halloween-hero__patch {
  position: absolute;
  bottom: 0;
}
.halloween-hero__patch--left { left: 0; width: clamp(130px, 21vw, 290px); }
.halloween-hero__patch--right { right: 0; width: clamp(120px, 19vw, 250px); }
.halloween-hero__patch-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 4px 6px rgba(43, 29, 58, 0.18));
  animation: halloween-hero-rise 1.1s cubic-bezier(.2, .7, .2, 1) 0.3s both;
}

.halloween-hero__bat { animation: halloween-hero-bob 4.6s ease-in-out infinite; }
.halloween-hero__wing {
  transform-origin: 0 0;
  animation: halloween-hero-flap 0.9s ease-in-out infinite;
}
.halloween-hero__star {
  animation: halloween-hero-twinkle 3.2s ease-in-out infinite;
}
.halloween-hero__face { animation: halloween-hero-flicker 3.4s ease-in-out infinite; }

@keyframes halloween-hero-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes halloween-hero-rise {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: none; }
}
@keyframes halloween-hero-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
@keyframes halloween-hero-flap {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(18deg); }
}
@keyframes halloween-hero-twinkle {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.85; }
}
@keyframes halloween-hero-flicker {
  0%, 100% { opacity: 1; }
  45% { opacity: 0.78; }
  60% { opacity: 0.95; }
}
@media (max-width: 640px) {
  .halloween-hero__web { width: clamp(100px, 30vw, 150px); }
  .halloween-hero__sky { width: clamp(140px, 40vw, 200px); }
  .halloween-hero__patch--left { width: clamp(110px, 36vw, 170px); }
  .halloween-hero__patch--right { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .halloween-hero__web, .halloween-hero__sky, .halloween-hero__patch-svg,
  .halloween-hero__bat, .halloween-hero__wing, .halloween-hero__star, .halloween-hero__face { animation: none; }
  .halloween-hero__star { opacity: 0.6; }
}
</style>
