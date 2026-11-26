<template>
  <!-- Frise de vagues fines turquoise et dorées qui dérivent lentement sous l'entête -->
  <div class="ete-sea" aria-hidden="true">
    <svg class="ete-sea__svg" :width="width" height="26" :viewBox="`0 0 ${width} 26`">
      <path
        v-for="(w, i) in waves"
        :key="i"
        class="ete-sea__wave"
        :d="w.d"
        fill="none"
        :stroke="w.color"
        :stroke-opacity="w.opacity"
        :stroke-width="w.width"
        stroke-linecap="round"
        :style="{ '--ete-wl': w.wl + 'px', animationDuration: w.dur + 's' }"
      />
    </svg>
  </div>
</template>

<script>
const WAVES = [
  { y: 7, amp: 4, wl: 140, color: '#5FB7B2', opacity: 0.95, width: 1.3, dur: 26 },
  { y: 13, amp: 3.4, wl: 96, color: '#5FB7B2', opacity: 0.5, width: 1, dur: 18 },
  { y: 19, amp: 3, wl: 200, color: '#E0A43B', opacity: 0.7, width: 1, dur: 34 },
]

export default {
  name: 'EteHeaderDecor',
  data: () => ({ width: 1600 }),
  computed: {
    waves() {
      // chaque vague déborde d'une longueur d'onde pour que la dérive (-wl) reste continue
      return WAVES.map(w => {
        const half = w.wl / 2
        const n = Math.ceil((this.width + w.wl) / half)
        let d = `M0 ${w.y} Q${half / 2} ${w.y - w.amp} ${half} ${w.y}`
        for (let i = 2; i <= n; i++) d += ` T${i * half} ${w.y}`
        return { ...w, d }
      })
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
.ete-sea {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 26px;
  overflow: hidden;
  pointer-events: none;
}
.ete-sea__svg {
  display: block;
  overflow: visible;
}
.ete-sea__wave {
  animation: ete-sea-drift linear infinite;
}
@keyframes ete-sea-drift {
  to { transform: translateX(calc(var(--ete-wl) * -1)); }
}
@media (prefers-reduced-motion: reduce) {
  .ete-sea__wave { animation: none; }
}
</style>
