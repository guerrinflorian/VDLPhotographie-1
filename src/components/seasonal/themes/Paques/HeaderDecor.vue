<template>
  <!-- Frise de Pâques sous l'entête : fil de petits fanions pastel, avec des œufs qui se balancent -->
  <div class="paques-bunting" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="paques-bunting__svg">
      <defs>
        <clipPath id="paques-hd-clip"><path :d="egg" /></clipPath>
        <linearGradient v-for="c in colors" :id="`paques-hd-g-${c.id}`" :key="c.id" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" :stop-color="c.light" />
          <stop offset="1" :stop-color="c.base" />
        </linearGradient>
        <!-- œuf miniature : deux bandes ondulées -->
        <g v-for="c in colors" :id="`paques-hd-egg-${c.id}`" :key="'e' + c.id">
          <path :d="egg" :fill="`url(#paques-hd-g-${c.id})`" />
          <g clip-path="url(#paques-hd-clip)" fill="none" :stroke="c.ink" stroke-width="3.2" stroke-opacity="0.9" stroke-linecap="round">
            <path d="M-22 -2 q5.5 -6 11 0 t11 0 t11 0 t11 0" />
            <path d="M-22 14 q5.5 -6 11 0 t11 0 t11 0 t11 0" />
          </g>
        </g>
      </defs>

      <path :d="wire" fill="none" stroke="#C2A191" stroke-width="1" stroke-linecap="round" />

      <!-- fanions -->
      <g v-for="(p, i) in pennants" :key="'p' + i" :transform="`translate(${p.x} ${p.y}) rotate(${p.r})`">
        <path d="M-5.5 0 L5.5 0 L0 12 Z" :fill="p.color" fill-opacity="0.95" />
        <path d="M-5.5 0 L5.5 0" stroke="#fff" stroke-opacity="0.5" stroke-width="1" />
      </g>

      <!-- œufs suspendus -->
      <g
        v-for="(e, i) in eggsHang"
        :key="'e' + i"
        class="paques-bunting__egg"
        :style="{ transformOrigin: `${e.x}px ${e.y}px`, animationDelay: e.delay + 's' }"
      >
        <line :x1="e.x" :y1="e.y" :x2="e.x" :y2="e.y + 3" stroke="#C2A191" stroke-width="0.9" />
        <use :href="`#paques-hd-egg-${e.egg}`" :transform="`translate(${e.x} ${e.y + 3 + 26 * 0.3}) scale(0.3)`" />
      </g>
    </svg>
  </div>
</template>

<script>
import { EGG, EGGS } from './eggs'

const TILE = 170
// courbe d'un feston : tangentes douces, creux modéré pour laisser de la place aux œufs
const P = [[0, 3], [45, 10], [125, 10], [170, 3]]
const PENNANT_COLORS = ['#B39BC8', '#A8D5BA', '#F3D774', '#F4C6CF', '#A9CDE3']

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
  name: 'PaquesHeaderDecor',
  data: () => ({ width: 1600, egg: EGG, colors: EGGS.slice(0, 5) }),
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
    pennants() {
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        ;[0.1, 0.27, 0.73, 0.9].forEach((t, k) => {
          const [x, y] = bez(t)
          out.push({
            x: r1(i * TILE + x),
            y: r1(y),
            r: Math.round(slope(t) * 0.35),
            color: PENNANT_COLORS[(i * 4 + k) % PENNANT_COLORS.length],
          })
        })
      }
      return out
    },
    eggsHang() {
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        const [x, y] = bez(0.5)
        out.push({
          x: r1(i * TILE + x),
          y: r1(y),
          egg: this.colors[(i * 2) % this.colors.length].id,
          delay: ((i * 7919) % 23) / 10,
        })
      }
      return out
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
.paques-bunting {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.paques-bunting__svg {
  display: block;
  overflow: visible;
}
.paques-bunting__egg {
  animation: paques-bunting-swing 4.2s ease-in-out infinite;
}
@keyframes paques-bunting-swing {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@media (max-width: 640px) {
  .paques-bunting { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .paques-bunting__egg { animation: none; }
}
</style>
