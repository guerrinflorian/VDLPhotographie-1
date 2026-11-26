<template>
  <!-- Guirlande de fanions orange / violet / nuit, avec quelques petites chauves-souris suspendues -->
  <div class="halloween-bunting" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="halloween-bunting__svg">
      <path :d="wire" fill="none" stroke="#5B4672" stroke-width="1.2" stroke-linecap="round" />
      <g v-for="(it, i) in items" :key="i" :transform="`translate(${it.x} ${it.y}) rotate(${it.r})`">
        <g class="halloween-bunting__sway" :style="{ animationDelay: it.delay + 's', animationDuration: it.dur + 's' }">
          <!-- fanion -->
          <template v-if="it.type === 'flag'">
            <path d="M-6.5 -0.5 Q0 2 6.5 -0.5 L0 14 Z" :fill="it.color" />
            <path d="M-6.5 -0.5 Q0 2 6.5 -0.5" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="0.8" />
            <circle cx="0" cy="3.6" r="1" fill="#F6E7C8" fill-opacity="0.8" />
          </template>
          <!-- chauve-souris suspendue, ailes repliées -->
          <template v-else>
            <line x1="0" y1="0" x2="0" y2="2.4" stroke="#2B1D3A" stroke-width="1" />
            <path d="M0 2 C-5 3.5 -6.5 10 -3.6 14.5 C-2.4 12.8 -1.2 12.8 0 14.2 C1.2 12.8 2.4 12.8 3.6 14.5 C6.5 10 5 3.5 0 2 Z" fill="#2B1D3A" />
            <circle cx="0" cy="15.4" r="2.5" fill="#2B1D3A" />
            <path d="M-2.3 16.8 L-3.6 20 L-0.9 18 Z M2.3 16.8 L3.6 20 L0.9 18 Z" fill="#2B1D3A" />
            <circle cx="-1" cy="15.6" r="0.55" fill="#F6A956" />
            <circle cx="1" cy="15.6" r="0.55" fill="#F6A956" />
          </template>
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
const TILE = 120
const FLAGS = ['#E07B24', '#8E5DB8', '#2B1D3A', '#E07B24', '#8E5DB8']
const SAG = 12 // creux de chaque feston

export default {
  name: 'HalloweenHeaderDecor',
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
    items() {
      // 4 points par feston (t), inclinés selon la pente ; une chauve-souris au milieu d'un feston sur trois
      const pts = [[0.16, 14], [0.38, 5], [0.62, -5], [0.84, -14]]
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        pts.forEach(([t, r], j) => {
          const mt = 1 - t
          const x = i * TILE + 3 * mt * mt * t * 40 + 3 * mt * t * t * (TILE - 40) + t * t * t * TILE
          const y = (mt * mt * mt + t * t * t) * 2 + 3 * mt * t * SAG
          const n = i * 4 + j
          const bat = i % 3 === 1 && j === 1
          out.push({
            x, y, r,
            type: bat ? 'bat' : 'flag',
            color: FLAGS[n % FLAGS.length],
            delay: ((n * 7919) % 23) / 10,
            dur: 3.2 + ((n * 31) % 10) / 6,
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
.halloween-bunting {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.halloween-bunting__svg {
  display: block;
  overflow: visible;
}
.halloween-bunting__sway {
  animation: halloween-bunting-sway 3.8s ease-in-out infinite;
}
@keyframes halloween-bunting-sway {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@media (max-width: 640px) {
  .halloween-bunting { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .halloween-bunting__sway { animation: none; }
}
</style>
