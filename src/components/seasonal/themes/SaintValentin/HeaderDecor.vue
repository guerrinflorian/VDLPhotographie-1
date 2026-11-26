<template>
  <!-- Frise de petits cœurs suspendus à un fil fin, sous l'entête -->
  <div class="valentin-garland" aria-hidden="true">
    <svg :width="width" height="30" :viewBox="`0 0 ${width} 30`" class="valentin-garland__svg" focusable="false">
      <defs>
        <linearGradient id="valentin-hd-rasp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E07A8C" />
          <stop offset="100%" stop-color="#A3445A" />
        </linearGradient>
        <linearGradient id="valentin-hd-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FBD9DF" />
          <stop offset="100%" stop-color="#EBA0AF" />
        </linearGradient>
      </defs>

      <!-- fil -->
      <path :d="wire" fill="none" stroke="#C25B6E" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round" />

      <!-- cœurs suspendus -->
      <g v-for="(h, i) in hearts" :key="i" :transform="`translate(${h.x} ${h.y})`">
        <g class="valentin-garland__swing" :style="{ animationDelay: h.delay + 's', animationDuration: h.dur + 's' }">
          <line x1="0" y1="0" x2="0" :y2="h.len" stroke="#C25B6E" stroke-opacity="0.55" stroke-width="0.8" />
          <g :transform="`translate(0 ${h.len}) scale(${h.s})`">
            <path
              :d="heart"
              transform="translate(-12 -5.2)"
              :fill="h.variant === 'outline' ? 'none' : `url(#valentin-hd-${h.variant})`"
              :stroke="h.variant === 'outline' ? '#C25B6E' : 'none'"
              :stroke-width="h.variant === 'outline' ? 1.7 : 0"
              stroke-linejoin="round"
            />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
const TILE = 150
const START = 2
const CTRL = 14
const HEART = 'M12 21 C12 21 3 14.5 3 8.5 C3 5.4 5.4 3 8.2 3 C9.9 3 11.4 3.9 12 5.2 C12.6 3.9 14.1 3 15.8 3 C18.6 3 21 5.4 21 8.5 C21 14.5 12 21 12 21 Z'

function bezier(t, p0, p1, p2, p3) {
  const mt = 1 - t
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3
}

export default {
  name: 'SaintValentinHeaderDecor',
  data: () => ({ width: 1600, heart: HEART }),
  computed: {
    tiles() {
      return Math.ceil(this.width / TILE) + 1
    },
    wire() {
      let d = `M0 ${START}`
      for (let i = 0; i < this.tiles; i++) {
        const x = i * TILE
        d += ` C${x + 42} ${CTRL} ${x + TILE - 42} ${CTRL} ${x + TILE} ${START}`
      }
      return d
    },
    hearts() {
      // trois cœurs par feston : tailles, longueurs de fil et styles alternés
      const spec = [
        { t: 0.2, len: 6, s: 0.5 },
        { t: 0.5, len: 3, s: 0.62 },
        { t: 0.8, len: 8, s: 0.46 },
      ]
      const variants = ['rasp', 'pink', 'outline', 'pink', 'rasp', 'outline']
      const out = []
      for (let i = 0; i < this.tiles; i++) {
        spec.forEach((p, j) => {
          const n = i * 3 + j
          out.push({
            x: i * TILE + bezier(p.t, 0, 42, TILE - 42, TILE),
            y: bezier(p.t, START, CTRL, CTRL, START),
            len: p.len,
            s: p.s,
            variant: variants[n % variants.length],
            delay: ((n * 7919) % 23) / 10,
            dur: 3.6 + (n % 4) * 0.5,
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
.valentin-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 30px;
  overflow: hidden;
  pointer-events: none;
  margin-top: -2px;
}
.valentin-garland__svg {
  display: block;
  overflow: visible;
}
.valentin-garland__swing {
  transform-origin: 0 0;
  animation: valentin-swing 4s ease-in-out infinite;
}
@keyframes valentin-swing {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@media (max-width: 640px) {
  .valentin-garland { transform: scale(0.8); transform-origin: top left; width: 125%; }
}
@media (prefers-reduced-motion: reduce) {
  .valentin-garland__swing { animation: none; }
}
</style>
