<template>
  <!-- Frise de la Saint-Nicolas : cordon doré, petits pains d'épices, mandarines, étoiles et cœurs suspendus -->
  <div class="nicolas-garland" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="nicolas-garland__svg">
      <path :d="wire" fill="none" stroke="#C9A24A" stroke-width="1.2" stroke-linecap="round" />
      <circle v-for="(k, i) in knots" :key="'k' + i" :cx="k" cy="2" r="1.6" fill="#A8322D" />

      <g v-for="(it, i) in items" :key="i" :transform="`translate(${it.x} ${it.y}) rotate(${it.r})`">
        <g class="nicolas-garland__sway" :style="{ animationDelay: it.delay + 's', animationDuration: it.dur + 's' }">
          <line x1="0" y1="0" x2="0" y2="3" stroke="#C9A24A" stroke-width="0.8" />
          <g :transform="`translate(0 ${3 - it.o.top}) scale(${it.s})`">
            <component :is="p.t" v-for="(p, k) in it.o.parts" :key="k" v-bind="p.a" />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
import { ORNAMENTS } from './shapes'

const TILE = 120
const SAG = 11
const ORDER = ['man', 'star', 'mandarin', 'heart', 'star', 'man', 'heart', 'mandarin']

export default {
  name: 'SaintNicolasHeaderDecor',
  data: () => ({ width: 1600 }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = 'M0 2'
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + 40} ${SAG} ${x + TILE - 40} ${SAG} ${x + TILE} 2`
      }
      return d
    },
    knots() {
      return Array.from({ length: this.tiles }, (_, i) => i * TILE).filter(x => x > 0)
    },
    items() {
      // 4 ornements par feston, inclinés selon la pente de la courbe
      const pts = [[0.14, 14], [0.38, 5], [0.62, -5], [0.86, -14]]
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        pts.forEach(([t, r], j) => {
          const mt = 1 - t
          const x = i * TILE + 3 * mt * mt * t * 40 + 3 * mt * t * t * (TILE - 40) + t * t * t * TILE
          const y = (mt * mt * mt + t * t * t) * 2 + 3 * mt * t * SAG
          const n = i * 4 + j
          out.push({
            x, y, r,
            o: ORNAMENTS[ORDER[n % ORDER.length]],
            s: 0.9,
            delay: ((n * 7919) % 23) / 10,
            dur: 3.4 + ((n * 31) % 10) / 6,
          })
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
.nicolas-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.nicolas-garland__svg {
  display: block;
  overflow: visible;
}
.nicolas-garland__sway {
  animation: nicolas-garland-sway 4s ease-in-out infinite;
}
@keyframes nicolas-garland-sway {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@media (max-width: 640px) {
  .nicolas-garland { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .nicolas-garland__sway { animation: none; }
}
</style>
