<template>
  <!-- Frise d'automne : liane fine avec petites feuilles suspendues qui se balancent -->
  <div class="automne-vine" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="automne-vine__svg">
      <path :d="vine" fill="none" stroke="#7A5A3A" stroke-width="1.2" stroke-linecap="round" />

      <!-- petites feuilles posées sur la liane -->
      <g v-for="(s, i) in sprigs" :key="'s' + i" :transform="`translate(${s.x} ${s.y}) rotate(${s.rot}) scale(${s.s})`">
        <g :transform="`translate(0 -${birch.off})`">
          <path :d="birch.d" :fill="s.c" fill-opacity="0.9" />
        </g>
      </g>

      <!-- baies d'églantier -->
      <g v-for="(b, i) in berries" :key="'b' + i" :transform="`translate(${b.x} ${b.y})`">
        <g class="automne-vine__sway" :style="{ animationDelay: b.delay + 's', animationDuration: b.dur + 's' }">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#7A5A3A" stroke-width="0.9" />
          <circle cx="0" cy="7" r="2.3" fill="#A63A2A" />
          <circle cx="-0.7" cy="6.2" r="0.7" fill="#fff" fill-opacity="0.5" />
        </g>
      </g>

      <!-- feuilles suspendues -->
      <g v-for="(l, i) in leaves" :key="'l' + i" :transform="`translate(${l.x} ${l.y})`">
        <g class="automne-vine__sway" :style="{ animationDelay: l.delay + 's', animationDuration: l.dur + 's' }">
          <line x1="0" y1="0" x2="0" y2="3.5" stroke="#7A5A3A" stroke-width="0.9" />
          <g :transform="`translate(0 3.5) rotate(${180 + l.tilt}) scale(${l.s})`">
            <g :transform="`translate(0 -${l.k.off})`">
              <path :d="l.k.d" :fill="l.c" stroke="#4A2618" stroke-opacity="0.25" stroke-width="0.5" stroke-linejoin="round" />
              <path :d="l.k.vein" fill="none" stroke="#4A2618" stroke-opacity="0.3" stroke-width="0.6" stroke-linecap="round" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
import { LEAF_KINDS, LEAF_COLORS, rng } from './shapes'

const TILE = 78
const KINDS = ['maple', 'oak', 'birch', 'maple', 'birch', 'oak']

export default {
  name: 'AutomneHeaderDecor',
  data: () => ({ width: 1600, birch: LEAF_KINDS.birch }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    // la liane ondule : creux puis crête, chaque segment est une quadratique
    vine() {
      let d = 'M0 4'
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` Q${x + TILE / 2} ${i % 2 ? -2 : 10} ${x + TILE} 4`
      }
      return d
    },
    leaves() {
      const rand = rng(77)
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        // milieu du segment : y = 2 + c/2
        const y = 2 + (i % 2 ? -2 : 10) / 2
        const kind = KINDS[i % KINDS.length]
        out.push({
          x: i * TILE + TILE / 2,
          y,
          k: LEAF_KINDS[kind],
          c: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)],
          s: (kind === 'birch' ? 0.95 : 0.78) * (0.85 + rand() * 0.3),
          tilt: (rand() - 0.5) * 24,
          delay: Math.round(rand() * 30) / 10,
          dur: 3.6 + rand() * 2,
        })
      }
      return out
    },
    // petites feuilles de part et d'autre de chaque nœud de la liane
    sprigs() {
      const rand = rng(31)
      const out = []
      for (let i = 1; i < this.tiles; i++) {
        const x = i * TILE
        const side = i % 2 ? 1 : -1
        out.push({
          x, y: 4,
          rot: 90 + side * (35 + rand() * 25),
          s: 0.5 + rand() * 0.15,
          c: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)],
        })
      }
      return out
    },
    berries() {
      const out = []
      for (let i = 3; i < this.tiles; i += 4) {
        out.push({ x: i * TILE, y: 4, delay: (i % 7) / 3, dur: 3.4 + (i % 5) / 4 })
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
.automne-vine {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.automne-vine__svg {
  display: block;
  overflow: visible;
}
.automne-vine__sway {
  animation: automne-vine-sway 4.5s ease-in-out infinite;
}
@keyframes automne-vine-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@media (max-width: 640px) {
  .automne-vine { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .automne-vine__sway { animation: none; }
}
</style>
