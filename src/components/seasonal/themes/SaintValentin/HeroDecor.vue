<template>
  <!-- Rameaux de roses poudrées dans les coins du hero, petits cœurs qui flottent sur les bords -->
  <div class="valentin-hero" aria-hidden="true">
    <svg
      v-for="side in ['left', 'right']"
      :key="side"
      :class="['valentin-hero__corner', `valentin-hero__corner--${side}`]"
      viewBox="0 0 340 260"
      focusable="false"
    >
      <defs>
        <radialGradient :id="`valentin-hero-${side}-petal`" cx="38%" cy="34%" r="75%">
          <stop offset="0%" stop-color="#FCE3E7" />
          <stop offset="55%" stop-color="#EBA0AF" />
          <stop offset="100%" stop-color="#C25B6E" />
        </radialGradient>
      </defs>

      <g v-for="(st, si) in stems" :key="si">
        <!-- tige -->
        <path :d="st.d" fill="none" stroke="#7E9575" stroke-width="1.6" stroke-linecap="round" />
        <!-- feuilles -->
        <g v-for="(l, li) in st.leaves" :key="'l' + li" :transform="`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`">
          <path d="M0 0 C4 -5.5 12 -5.5 17 0 C12 5.5 4 5.5 0 0 Z" fill="#9DB394" fill-opacity="0.9" stroke="#7E9575" stroke-width="0.7" />
          <path d="M1 0 L15 0" stroke="#7E9575" stroke-width="0.6" stroke-opacity="0.8" />
        </g>
        <!-- roses -->
        <g v-for="(r, ri) in st.roses" :key="'r' + ri" :transform="`translate(${r.x} ${r.y}) rotate(${r.rot}) scale(${r.s})`">
          <circle r="12" :fill="`url(#valentin-hero-${side}-petal)`" stroke="#A3445A" stroke-width="0.7" />
          <path d="M-10.5 3 C-8.5 9.5 -1 11.5 4.5 9.8" fill="none" stroke="#A3445A" stroke-width="0.8" stroke-linecap="round" />
          <path d="M10 -2 C11.5 4 8 9.6 3 11" fill="none" stroke="#A3445A" stroke-width="0.8" stroke-linecap="round" />
          <path d="M-9 -4 C-8 -9 -3 -11.5 2 -11" fill="none" stroke="#A3445A" stroke-width="0.7" stroke-linecap="round" stroke-opacity="0.8" />
          <path
            d="M0 0 C2.5 -0.8 3.6 -3.4 1.2 -5 C-1.6 -6.8 -5.4 -4.4 -5.2 -0.8 C-5 3.2 -1 6 3.2 5.2 C7.6 4.2 8.8 -1.2 6.6 -5 C4.2 -9.2 -2.6 -9.6 -6.6 -7"
            fill="none" stroke="#8E3549" stroke-width="0.9" stroke-linecap="round" stroke-opacity="0.85"
          />
        </g>
      </g>
    </svg>

    <!-- cœurs flottants -->
    <svg
      v-for="(h, i) in hearts"
      :key="'h' + i"
      :class="['valentin-heart', { 'hide-sm': h.hideSm }]"
      :style="{ left: h.x + '%', top: h.y + '%', width: h.size + 'px', animationDelay: h.delay + 's', animationDuration: h.dur + 's' }"
      viewBox="0 0 24 24"
      focusable="false"
    >
      <path
        :d="heart"
        :fill="h.filled ? h.color : 'none'"
        :fill-opacity="h.filled ? 0.85 : 0"
        :stroke="h.color"
        :stroke-width="h.filled ? 0 : 1.3"
        stroke-linejoin="round"
      />
    </svg>
  </div>
</template>

<script>
const HEART = 'M12 21 C12 21 3 14.5 3 8.5 C3 5.4 5.4 3 8.2 3 C9.9 3 11.4 3.9 12 5.2 C12.6 3.9 14.1 3 15.8 3 C18.6 3 21 5.4 21 8.5 C21 14.5 12 21 12 21 Z'

const f = n => Math.round(n * 10) / 10

// Tige en courbe de Bézier quadratique : roses et feuilles posées à des positions t données
function makeStem(p0, p1, p2, roses, leaves) {
  const at = t => {
    const mt = 1 - t
    return {
      x: mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
      y: mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1],
      a: Math.atan2(2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])),
    }
  }
  return {
    d: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`,
    roses: roses.map(r => {
      const p = at(r.t)
      return { x: f(p.x), y: f(p.y), s: r.s, rot: r.rot }
    }),
    leaves: leaves.map(l => {
      const p = at(l.t)
      return { x: f(p.x), y: f(p.y), rot: f(((p.a + l.side * 0.85) * 180) / Math.PI), s: l.s }
    }),
  }
}

export default {
  name: 'SaintValentinHeroDecor',
  data() {
    return {
      heart: HEART,
      stems: [
        makeStem(
          [-10, 30], [120, 0], [290, 62],
          [{ t: 0.1, s: 1.5, rot: -20 }, { t: 0.4, s: 1.1, rot: 25 }, { t: 0.74, s: 0.8, rot: -10 }],
          [
            { t: 0.25, side: -1, s: 1.15 }, { t: 0.27, side: 1, s: 0.9 }, { t: 0.55, side: -1, s: 1 },
            { t: 0.58, side: 1, s: 1.1 }, { t: 0.88, side: -1, s: 0.9 }, { t: 0.95, side: 1, s: 0.8 },
          ]
        ),
        makeStem(
          [-10, 112], [44, 98], [104, 150],
          [{ t: 0.55, s: 0.95, rot: 15 }],
          [{ t: 0.3, side: -1, s: 0.95 }, { t: 0.34, side: 1, s: 0.8 }, { t: 0.82, side: 1, s: 0.8 }]
        ),
      ],
      hearts: [
        { x: 4, y: 58, size: 22, color: '#C25B6E', filled: false, delay: 0, dur: 6 },
        { x: 9, y: 76, size: 12, color: '#F2B5C0', filled: true, delay: 1.4, dur: 5.2 },
        { x: 3, y: 88, size: 16, color: '#C25B6E', filled: true, delay: 2.2, dur: 6.4 },
        { x: 94, y: 56, size: 20, color: '#C25B6E', filled: false, delay: 0.8, dur: 5.6 },
        { x: 90, y: 74, size: 12, color: '#F2B5C0', filled: true, delay: 2, dur: 5 },
        { x: 96, y: 88, size: 18, color: '#C25B6E', filled: true, delay: 0.3, dur: 6.2 },
        { x: 22, y: 10, size: 10, color: '#F2B5C0', filled: true, delay: 1.1, dur: 5.4, hideSm: true },
        { x: 78, y: 12, size: 11, color: '#C25B6E', filled: false, delay: 2.6, dur: 5.8, hideSm: true },
      ],
    }
  },
}
</script>

<style scoped>
.valentin-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.valentin-hero__corner {
  position: absolute;
  top: 0;
  width: clamp(170px, 26vw, 340px);
  height: auto;
  filter: drop-shadow(0 4px 6px rgba(163, 68, 90, 0.16));
  animation: valentin-corner-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.valentin-hero__corner--left { left: 0; }
.valentin-hero__corner--right { right: 0; transform: scaleX(-1); animation-name: valentin-corner-in-right; }

.valentin-heart {
  position: absolute;
  opacity: 0.7;
  animation: valentin-float 6s ease-in-out infinite;
}

@keyframes valentin-float {
  0%, 100% { transform: translateY(0) rotate(-6deg); opacity: 0.45; }
  50% { transform: translateY(-9px) rotate(6deg); opacity: 0.85; }
}
@keyframes valentin-corner-in {
  from { opacity: 0; transform: translateY(-26px); }
  to { opacity: 1; transform: none; }
}
@keyframes valentin-corner-in-right {
  from { opacity: 0; transform: scaleX(-1) translateY(-26px); }
  to { opacity: 1; transform: scaleX(-1); }
}
@media (max-width: 640px) {
  .hide-sm { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .valentin-hero__corner, .valentin-heart { animation: none; }
  .valentin-heart { opacity: 0.6; }
}
</style>
