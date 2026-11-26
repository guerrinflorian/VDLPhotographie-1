<template>
  <!-- Frise de petits nœuds papillon suspendus à un fil rayé (bleu marine et moutarde) -->
  <div class="fdp-frise" aria-hidden="true">
    <svg class="fdp-frise__svg" :width="width" height="28" :viewBox="`0 0 ${width} 28`">
      <defs>
        <!-- nœud papillon : couleur pilotée par `color` sur le <use> -->
        <symbol id="fdp-hdr-bow" viewBox="-11 -7 22 14">
          <path d="M1.6 -1.3 C5.2 -6.6 9.8 -6.8 10.7 -5.3 C9.4 -2 9.4 2 10.7 5.3 C9.8 6.8 5.2 6.6 1.6 1.3 Z" fill="currentColor" />
          <path d="M-1.6 -1.3 C-5.2 -6.6 -9.8 -6.8 -10.7 -5.3 C-9.4 -2 -9.4 2 -10.7 5.3 C-9.8 6.8 -5.2 6.6 -1.6 1.3 Z" fill="currentColor" />
          <path d="M3 -0.7 L8.6 -3.8 M3 0.7 L8.6 3.8 M-3 -0.7 L-8.6 -3.8 M-3 0.7 L-8.6 3.8" fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.5" stroke-linecap="round" />
          <rect x="-2.4" y="-3.2" width="4.8" height="6.4" rx="1.6" fill="currentColor" />
          <rect x="-2.4" y="-3.2" width="4.8" height="6.4" rx="1.6" fill="#000" fill-opacity="0.2" />
          <path d="M-1 -2.2 V2.2" stroke="#fff" stroke-opacity="0.35" stroke-width="0.6" stroke-linecap="round" />
        </symbol>
      </defs>

      <!-- double fil rayé -->
      <line x1="0" y1="1.4" :x2="width" y2="1.4" stroke="#3E5C7E" stroke-opacity="0.5" stroke-width="1" />
      <line x1="0" y1="3.4" :x2="width" y2="3.4" stroke="#D9A441" stroke-opacity="0.55" stroke-width="0.6" />

      <!-- petits losanges entre les nœuds -->
      <path v-for="(p, i) in diamonds" :key="'d' + i" :d="p" fill="#D9A441" fill-opacity="0.8" />

      <!-- nœuds papillon -->
      <g v-for="(b, i) in bows" :key="i" class="fdp-frise__bow" :style="{ transformOrigin: `${b.x}px 3.4px`, animationDelay: b.delay + 's' }">
        <line :x1="b.x" y1="3.4" :x2="b.x" y2="8" stroke="#3E5C7E" stroke-opacity="0.55" stroke-width="0.7" />
        <use href="#fdp-hdr-bow" :x="b.x - 11" y="7.5" width="22" height="14" :style="{ color: b.color }" />
      </g>
    </svg>
  </div>
</template>

<script>
const STEP = 56
const COLORS = ['#3E5C7E', '#D9A441']

export default {
  name: 'FeteDesPeresHeaderDecor',
  data: () => ({ width: 1600 }),
  computed: {
    count() {
      return Math.ceil(this.width / STEP) + 1
    },
    bows() {
      const out = []
      for (let i = 0; i < this.count; i++) {
        out.push({
          x: STEP / 2 + i * STEP,
          color: COLORS[i % COLORS.length],
          delay: ((i * 7919) % 29) / 10,
        })
      }
      return out
    },
    diamonds() {
      const out = []
      for (let i = 0; i < this.count; i++) {
        const x = i * STEP
        const y = 3.4
        out.push(`M${x} ${y - 2.4} L${x + 2.4} ${y} L${x} ${y + 2.4} L${x - 2.4} ${y} Z`)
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
.fdp-frise {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 28px;
  overflow: hidden;
  pointer-events: none;
  animation: fdp-frise-in 0.8s ease-out both;
}
.fdp-frise__svg {
  display: block;
  overflow: visible;
}
.fdp-frise__bow {
  animation: fdp-frise-sway 5s ease-in-out infinite;
}
@keyframes fdp-frise-sway {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes fdp-frise-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .fdp-frise, .fdp-frise__bow { animation: none; }
}
</style>
