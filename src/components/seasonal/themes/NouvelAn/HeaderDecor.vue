<template>
  <!-- Frise de fanions dorés accrochée sous l'entête, avec de petites étoiles scintillantes -->
  <div class="nouvelan-bunting" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="nouvelan-bunting__svg" focusable="false">
      <defs>
        <linearGradient v-for="c in colors" :id="`nouvelan-pennant-${c.id}`" :key="c.id" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" :stop-color="c.light" />
          <stop offset="100%" :stop-color="c.dark" />
        </linearGradient>
      </defs>

      <!-- fil doré en festons -->
      <path :d="wire" fill="none" stroke="#B8913F" stroke-width="1" stroke-linecap="round" stroke-opacity="0.85" />

      <!-- fanions -->
      <g v-for="(p, i) in pennants" :key="'p' + i" :transform="`translate(${p.x} ${p.y}) rotate(${p.r})`">
        <path d="M-6.5 -0.5 Q0 2.2 6.5 -0.5 L0 15 Z" :fill="`url(#nouvelan-pennant-${p.color.id})`" />
        <path d="M-6.5 -0.5 Q0 2.2 6.5 -0.5" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.8" />
      </g>

      <!-- étoiles sur le fil -->
      <g v-for="(s, i) in stars" :key="'s' + i" :transform="`translate(${s.x} ${s.y})`">
        <path
          class="nouvelan-bunting__star"
          :style="{ animationDelay: s.delay + 's' }"
          :transform="`scale(${s.size})`"
          d="M0 -5 C0.6 -1.6 1.6 -0.6 5 0 C1.6 0.6 0.6 1.6 0 5 C-0.6 1.6 -1.6 0.6 -5 0 C-1.6 -0.6 -0.6 -1.6 0 -5 Z"
          fill="#E9C46A"
        />
      </g>
    </svg>
  </div>
</template>

<script>
const TILE = 132
const COLORS = [
  { id: 'gold', light: '#F1D488', dark: '#B8913F' },
  { id: 'champagne', light: '#FBF1D6', dark: '#D9C08A' },
  { id: 'deep', light: '#34345A', dark: '#1B1B2F' },
]
// courbe du fil : cubique de (0,2) à (TILE,2) avec deux points de contrôle à y = 15
const CTRL = 15
const START = 2

function bezierY(t) {
  const mt = 1 - t
  return mt * mt * mt * START + 3 * mt * mt * t * CTRL + 3 * mt * t * t * CTRL + t * t * t * START
}
function bezierX(t) {
  const mt = 1 - t
  return 3 * mt * mt * t * 38 + 3 * mt * t * t * (TILE - 38) + t * t * t * TILE
}

export default {
  name: 'NouvelAnHeaderDecor',
  data: () => ({ width: 1600, colors: COLORS }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = `M0 ${START}`
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + 38} ${CTRL} ${x + TILE - 38} ${CTRL} ${x + TILE} ${START}`
      }
      return d
    },
    pennants() {
      // trois fanions par feston, légèrement inclinés selon la pente du fil
      const pts = [[0.2, 12], [0.5, 0], [0.8, -12]]
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        pts.forEach(([t, r], j) => {
          const n = i * 3 + j
          out.push({
            x: i * TILE + bezierX(t),
            y: bezierY(t),
            r,
            // alternance or / champagne, avec un fanion nuit de temps en temps
            color: COLORS[n % 5 === 4 ? 2 : n % 2],
          })
        })
      }
      return out
    },
    stars() {
      // une étoile à la jonction de chaque feston
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        out.push({ x: i * TILE, y: START, size: 1 + (i % 3) * 0.15, delay: ((i * 7919) % 23) / 10 })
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
.nouvelan-bunting {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.nouvelan-bunting__svg {
  display: block;
  overflow: visible;
  filter: drop-shadow(0 1px 1px rgba(27, 27, 47, 0.12));
}
.nouvelan-bunting__star {
  transform-box: fill-box;
  transform-origin: center;
  animation: nouvelan-bunting-twinkle 3.2s ease-in-out infinite;
}
@keyframes nouvelan-bunting-twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
@media (max-width: 640px) {
  .nouvelan-bunting { transform: scale(0.8); transform-origin: top left; width: 125%; }
}
@media (prefers-reduced-motion: reduce) {
  .nouvelan-bunting__star { animation: none; }
}
</style>
