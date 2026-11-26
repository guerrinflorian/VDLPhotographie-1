<template>
  <!-- Guirlande lumineuse accrochée sous l'entête -->
  <div class="noel-garland" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="noel-garland__svg">
      <defs>
        <radialGradient v-for="c in colors" :id="`noel-bulb-${c.id}`" :key="c.id" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#fff" stop-opacity="0.95" />
          <stop offset="35%" :stop-color="c.light" />
          <stop offset="100%" :stop-color="c.dark" />
        </radialGradient>
      </defs>
      <path :d="wire" fill="none" stroke="#2F4A3A" stroke-width="1.4" stroke-linecap="round" />
      <g v-for="(b, i) in bulbs" :key="i" :transform="`translate(${b.x} ${b.y}) rotate(${b.r})`">
        <g class="noel-bulb" :style="{ animationDelay: b.delay + 's', '--glow': b.color.light }">
          <rect x="-2.2" y="-1" width="4.4" height="4" rx="1" fill="#B89A55" />
          <path d="M0 3 C4.4 3 5 8 4.2 11 C3.4 14 1.6 15.6 0 15.6 C-1.6 15.6 -3.4 14 -4.2 11 C-5 8 -4.4 3 0 3 Z" :fill="`url(#noel-bulb-${b.color.id})`" />
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
const TILE = 150
const COLORS = [
  { id: 'gold', light: '#F6D77B', dark: '#C4962E' },
  { id: 'red', light: '#E8675E', dark: '#9E2A25' },
  { id: 'green', light: '#73B98A', dark: '#2E6B45' },
  { id: 'warm', light: '#FFF3CF', dark: '#E6C27A' },
]

export default {
  name: 'NoelHeaderDecor',
  data: () => ({ width: 1600, colors: COLORS }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = 'M0 2'
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + 40} 20 ${x + TILE - 40} 20 ${x + TILE} 2`
      }
      return d
    },
    bulbs() {
      // points sur la courbe de Bézier (t = 0.22, 0.5, 0.78) + légère inclinaison selon la pente
      const pts = [[0.22, 12], [0.5, 0], [0.78, -12]]
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        pts.forEach(([t, r], j) => {
          const mt = 1 - t
          const x = i * TILE + 3 * mt * mt * t * 40 + 3 * mt * t * t * (TILE - 40) + t * t * t * TILE
          const y = mt * mt * mt * 2 + 3 * mt * mt * t * 20 + 3 * mt * t * t * 20 + t * t * t * 2
          const n = i * 3 + j
          out.push({
            x, y, r,
            color: COLORS[n % COLORS.length],
            delay: ((n * 7919) % 23) / 10,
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
.noel-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -3px;
}
.noel-garland__svg {
  display: block;
  overflow: visible;
}
.noel-bulb {
  animation: noel-twinkle 2.6s ease-in-out infinite;
  filter: drop-shadow(0 0 3px var(--glow));
}
@keyframes noel-twinkle {
  0%, 100% { opacity: 1; filter: drop-shadow(0 0 4px var(--glow)); }
  50% { opacity: 0.55; filter: drop-shadow(0 0 0 transparent); }
}
@media (max-width: 640px) {
  .noel-garland { transform: scale(0.8); transform-origin: top left; width: 125%; }
}
@media (prefers-reduced-motion: reduce) {
  .noel-bulb { animation: none; }
}
</style>
