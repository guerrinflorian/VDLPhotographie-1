<template>
  <!-- Fine liane fleurie sous l'entête : tige ondulée, petites feuilles et fleurs de cerisier -->
  <div class="printemps-vine" aria-hidden="true">
    <svg :width="width" height="28" :viewBox="`0 0 ${width} 28`" class="printemps-vine__svg">
      <defs>
        <radialGradient id="printemps-hd-heart" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E8879F" />
          <stop offset="100%" stop-color="#F6B9C7" stop-opacity="0" />
        </radialGradient>
        <g id="printemps-hd-bloom">
          <path
            v-for="k in 5"
            :key="k"
            :d="petal"
            :transform="`rotate(${(k - 1) * 72})`"
            fill="#FDEEF1"
            stroke="#EFA3B5"
            stroke-opacity="0.8"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <circle r="6" fill="url(#printemps-hd-heart)" />
          <circle r="1.8" fill="#C8708A" />
        </g>
      </defs>

      <path :d="wire" fill="none" stroke="#8FAE7E" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.9" />

      <g v-for="(l, i) in leaves" :key="'l' + i" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
        <path :d="leaf" :fill="l.c" fill-opacity="0.9" />
      </g>

      <g v-for="(b, i) in buds" :key="'b' + i" :transform="`translate(${b.x} ${b.y}) rotate(${b.r})`">
        <ellipse cx="0" cy="-2.2" rx="1.8" ry="3" fill="#F0B4C2" />
        <path d="M-1.9 -0.3 Q0 1.8 1.9 -0.3 Q0 -1.4 -1.9 -0.3 Z" fill="#8FAE7E" />
      </g>

      <g v-for="(f, i) in blooms" :key="'f' + i" class="printemps-vine__bloom" :style="{ animationDelay: f.delay + 's' }">
        <use href="#printemps-hd-bloom" :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`" />
      </g>
    </svg>
  </div>
</template>

<script>
import { rng, PETAL, LEAF, GREENS } from './blossom'

const TILE = 240
// courbe de Bézier cubique d'une arche : départ et arrivée à la même hauteur, tangentes alignées (raccord lisse)
const P = [[0, 10], [72, 24], [168, -4], [240, 10]]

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

export default {
  name: 'PrintempsHeaderDecor',
  data: () => ({ width: 1600, petal: PETAL, leaf: LEAF }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = `M0 ${P[0][1] + 0}`
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + P[1][0]} ${P[1][1]} ${x + P[2][0]} ${P[2][1]} ${x + TILE} ${P[3][1]}`
      }
      return d
    },
    // feuilles, fleurs et bourgeons répartis le long de la liane
    items() {
      const leaves = []
      const blooms = []
      const buds = []
      for (let i = 0; i < this.tiles; i++) {
        const rand = rng(i * 13 + 5)
        const ox = i * TILE
        ;[0.1, 0.27, 0.66, 0.84].forEach((t, k) => {
          const [x, y] = bez(t)
          const side = k % 2 ? -1 : 1
          leaves.push({
            x: Math.round((ox + x) * 10) / 10,
            y: Math.round(y * 10) / 10,
            r: Math.round(slope(t) + side * (48 + rand() * 18)),
            s: Math.round((0.85 + rand() * 0.35) * 100) / 100,
            c: GREENS[(i + k) % GREENS.length],
          })
        })
        const [fx, fy] = bez(0.47)
        blooms.push({
          x: Math.round((ox + fx) * 10) / 10,
          y: Math.round(fy * 10) / 10,
          r: Math.round(rand() * 72),
          s: Math.round((0.42 + rand() * 0.1) * 100) / 100,
          delay: Math.round(rand() * 40) / 10,
        })
        const [bx, by] = bez(0.97)
        buds.push({ x: Math.round((ox + bx) * 10) / 10, y: Math.round(by * 10) / 10, r: Math.round(slope(0.97) + 90 - 40) })
        const [cx, cy] = bez(0.2)
        buds.push({ x: Math.round((ox + cx) * 10) / 10, y: Math.round(cy * 10) / 10 + 0, r: Math.round(slope(0.2) + 90 + 55) })
      }
      return { leaves, blooms, buds }
    },
    leaves() { return this.items.leaves },
    blooms() { return this.items.blooms },
    buds() { return this.items.buds },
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
.printemps-vine {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 28px;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.95;
}
.printemps-vine__svg {
  display: block;
  overflow: visible;
}
.printemps-vine__bloom {
  animation: printemps-vine-breathe 5s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
@keyframes printemps-vine-breathe {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.72; }
}
@media (max-width: 640px) {
  .printemps-vine { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .printemps-vine__bloom { animation: none; }
}
</style>
