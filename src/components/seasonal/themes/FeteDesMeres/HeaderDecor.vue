<template>
  <!-- Frise fine sous l'entête : fil corail, petites fleurs, feuilles et cœurs suspendus -->
  <div class="fdm-frieze" aria-hidden="true">
    <svg :width="width" height="28" :viewBox="`0 0 ${width} 28`" class="fdm-frieze__svg">
      <defs>
        <g id="fdm-hd-fleur">
          <path
            v-for="k in 5"
            :key="k"
            :d="roundPetal"
            :transform="`rotate(${(k - 1) * 72})`"
            fill="#FDF1EC"
            stroke="#D98A7A"
            stroke-width="1.3"
            stroke-linejoin="round"
          />
          <circle r="2.8" fill="#F6C9B5" stroke="#D98A7A" stroke-width="0.9" />
        </g>
      </defs>

      <path :d="wire" fill="none" stroke="#D98A7A" stroke-width="1" stroke-linecap="round" stroke-opacity="0.85" />

      <g v-for="(l, i) in items.leaves" :key="'l' + i" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
        <path :d="leaf" :fill="l.c" fill-opacity="0.9" />
      </g>

      <g v-for="(h, i) in items.hearts" :key="'h' + i" :transform="`translate(${h.x} ${h.y})`">
        <g class="fdm-frieze__heart" :style="{ animationDelay: h.delay + 's', transformOrigin: '0px 0px' }">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#D98A7A" stroke-width="0.8" />
          <path :d="heart" :transform="`translate(0 ${4 + 13 * 0.55}) scale(0.55)`" fill="#F6C9B5" fill-opacity="0.8" stroke="#D98A7A" stroke-width="1.5" stroke-linejoin="round" />
        </g>
      </g>

      <use v-for="(f, i) in items.fleurs" :key="'f' + i" href="#fdm-hd-fleur" :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`" />
    </svg>
  </div>
</template>

<script>
import { rng, HEART, LEAF, ROUND_PETAL, SAGE } from './flora'

const TILE = 200
// un feston par tuile : départ et arrivée à la même hauteur, tangentes alignées
const P = [[0, 8], [60, 18], [140, -2], [200, 8]]

const bez = t => {
  const m = 1 - t
  return [
    m * m * m * P[0][0] + 3 * m * m * t * P[1][0] + 3 * m * t * t * P[2][0] + t * t * t * P[3][0],
    m * m * m * P[0][1] + 3 * m * m * t * P[1][1] + 3 * m * t * t * P[2][1] + t * t * t * P[3][1],
  ]
}
const slope = t => {
  const m = 1 - t
  const dx = 3 * m * m * (P[1][0] - P[0][0]) + 6 * m * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const dy = 3 * m * m * (P[1][1] - P[0][1]) + 6 * m * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  return (Math.atan2(dy, dx) * 180) / Math.PI
}
const r1 = n => Math.round(n * 10) / 10

export default {
  name: 'FeteDesMeresHeaderDecor',
  data: () => ({ width: 1600, heart: HEART, leaf: LEAF, roundPetal: ROUND_PETAL }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = `M0 ${P[0][1]}`
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + P[1][0]} ${P[1][1]} ${x + P[2][0]} ${P[2][1]} ${x + TILE} ${P[3][1]}`
      }
      return d
    },
    items() {
      const leaves = []
      const hearts = []
      const fleurs = []
      for (let i = 0; i < this.tiles; i++) {
        const rand = rng(i * 17 + 3)
        const ox = i * TILE
        ;[0.1, 0.2, 0.8, 0.9].forEach((t, k) => {
          const [x, y] = bez(t)
          const side = k % 2 ? -1 : 1
          leaves.push({
            x: r1(ox + x), y: r1(y),
            r: Math.round(slope(t) + side * (50 + rand() * 16)),
            s: r1(0.8 + rand() * 0.3),
            c: SAGE[(i + k) % SAGE.length],
          })
        })
        ;[0.3, 0.7].forEach(t => {
          const [x, y] = bez(t)
          hearts.push({ x: r1(ox + x), y: r1(y), delay: r1(rand() * 3) })
        })
        const [fx, fy] = bez(0.5)
        fleurs.push({ x: r1(ox + fx), y: r1(fy), r: Math.round(rand() * 72), s: r1(0.5 + rand() * 0.1) })
      }
      return { leaves, hearts, fleurs }
    },
  },
  mounted() {
    this.measure()
    this.onResize = () => this.measure()
    window.addEventListener('resize', this.onResize, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.onResize)
  },
  methods: {
    measure() {
      this.width = Math.max(320, window.innerWidth)
    },
  },
}
</script>

<style scoped>
.fdm-frieze {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 28px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -1px;
}
.fdm-frieze__svg {
  display: block;
  overflow: visible;
}
.fdm-frieze__heart {
  animation: fdm-frieze-sway 4s ease-in-out infinite;
}
@keyframes fdm-frieze-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@media (max-width: 640px) {
  .fdm-frieze { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .fdm-frieze__heart { animation: none; }
}
</style>
