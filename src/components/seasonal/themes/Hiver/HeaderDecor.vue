<template>
  <!-- Frise givrée sous l'entête : fins glaçons et petits flocons géométriques -->
  <div class="hiver-frost" aria-hidden="true">
    <svg :width="width" height="28" :viewBox="`0 0 ${width} 28`" class="hiver-frost__svg" focusable="false">
      <defs>
        <linearGradient id="hiver-icicle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EAF2F8" stop-opacity="0.95" />
          <stop offset="60%" stop-color="#BFD3E2" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#7C9CB4" stop-opacity="0.55" />
        </linearGradient>
        <!-- flocon à six branches -->
        <g id="hiver-hd-flake" fill="none" stroke="#7C9CB4" stroke-width="0.9" stroke-linecap="round">
          <g v-for="a in [0, 60, 120]" :key="a" :transform="`rotate(${a})`">
            <line x1="0" y1="-5.5" x2="0" y2="5.5" />
            <path d="M-1.8 -3.6 L0 -2 L1.8 -3.6 M-1.8 3.6 L0 2 L1.8 3.6" />
          </g>
        </g>
      </defs>

      <!-- fine ligne de givre -->
      <rect x="0" y="0" :width="width" height="1.2" fill="#BFD3E2" fill-opacity="0.7" />

      <!-- glaçons -->
      <path v-for="(c, i) in icicles" :key="'i' + i" :d="c.d" fill="url(#hiver-icicle)" stroke="#8FB0C8" stroke-width="0.6" stroke-opacity="0.7" stroke-linejoin="round" />

      <!-- flocons -->
      <g v-for="(fl, i) in flakes" :key="'f' + i" :transform="`translate(${fl.x} ${fl.y}) scale(${fl.s})`">
        <g class="hiver-frost__flake" :style="{ animationDelay: fl.delay + 's' }">
          <use href="#hiver-hd-flake" />
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const f = n => Math.round(n * 10) / 10

export default {
  name: 'HiverHeaderDecor',
  data: () => ({ width: 1600 }),
  computed: {
    // positions des flocons : tous les ~110 px, légèrement décalées
    flakes() {
      const rand = rng(41)
      const out = []
      for (let x = 70, n = 0; x < this.width; x += 100 + rand() * 40, n++) {
        out.push({ x: f(x), y: 18 + (n % 2) * 1.5, s: f(0.85 + rand() * 0.35), delay: f(rand() * 3) })
      }
      return out
    },
    icicles() {
      const rand = rng(97)
      const fx = this.flakes.map(fl => fl.x)
      const out = []
      let x = 3
      while (x < this.width) {
        const w = 3 + rand() * 3.5
        let len = 6 + rand() * 6
        if (rand() > 0.78) len += 9 // quelques glaçons plus longs
        // les glaçons restent courts à l'aplomb d'un flocon
        if (fx.some(v => Math.abs(v - x) < 12)) len = Math.min(len, 8)
        const j = (rand() - 0.5) * 1.2
        const l = f(x - w / 2)
        const r = f(x + w / 2)
        out.push({
          d: `M${l} 0 Q${f(x - w * 0.18)} ${f(len * 0.6)} ${f(x + j)} ${f(len)} Q${f(x + w * 0.18)} ${f(len * 0.6)} ${r} 0 Z`,
        })
        x += w + 5 + rand() * 9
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
.hiver-frost {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 28px;
  overflow: hidden;
  pointer-events: none;
}
.hiver-frost__svg {
  display: block;
  overflow: visible;
}
.hiver-frost__flake {
  animation: hiver-frost-twinkle 4.2s ease-in-out infinite;
}
@keyframes hiver-frost-twinkle {
  0%, 100% { opacity: 0.95; }
  50% { opacity: 0.4; }
}
@media (max-width: 640px) {
  .hiver-frost { transform: scale(0.85); transform-origin: top left; width: 118%; }
}
@media (prefers-reduced-motion: reduce) {
  .hiver-frost__flake { animation: none; }
}
</style>
