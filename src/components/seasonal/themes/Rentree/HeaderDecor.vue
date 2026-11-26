<template>
  <!-- Frise de crayons de couleur alignés, pointes vers le bas, accrochés sous l'entête -->
  <div class="rentree-crayons" aria-hidden="true">
    <svg class="rentree-crayons__svg" :width="width" height="28" :viewBox="`0 0 ${width} 28`">
      <defs>
        <!-- crayon (pointe en bas) : couleur pilotée par `color` sur le <use> -->
        <symbol id="rentree-hdr-pencil" viewBox="0 0 7 44">
          <rect x="0" y="0" width="7" height="34" fill="currentColor" />
          <rect x="1.1" y="0" width="1.2" height="34" fill="#fff" fill-opacity="0.32" />
          <rect x="5" y="0" width="2" height="34" fill="#000" fill-opacity="0.16" />
          <path d="M0 34 L7 34 L3.5 44 Z" fill="#EBCFA4" />
          <path d="M2.45 40.9 L4.55 40.9 L3.5 44 Z" fill="#2F3A33" />
        </symbol>
      </defs>
      <use
        v-for="(p, i) in pencils"
        :key="i"
        href="#rentree-hdr-pencil"
        :x="p.x"
        :y="p.y"
        width="7"
        height="44"
        :style="{ color: p.color }"
      />
    </svg>
  </div>
</template>

<script>
const STEP = 9.5
const COLORS = ['#C0503F', '#E8C35A', '#4F7A62', '#6C8EA6', '#C9A777', '#E0834F', '#2F4538']

// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default {
  name: 'RentreeHeaderDecor',
  data: () => ({ width: 1600 }),
  computed: {
    pencils() {
      const rand = rng(7)
      const n = Math.ceil(this.width / STEP) + 1
      const out = []
      let prev = -1
      for (let i = 0; i < n; i++) {
        // deux crayons voisins n'ont jamais la même couleur
        let c = Math.floor(rand() * COLORS.length)
        if (c === prev) c = (c + 1) % COLORS.length
        prev = c
        const tip = 12 + Math.round(rand() * 12)
        out.push({ x: +(i * STEP).toFixed(1), y: tip - 44, color: COLORS[c] })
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
.rentree-crayons {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 28px;
  overflow: hidden;
  pointer-events: none;
  animation: rentree-crayons-in 0.9s cubic-bezier(.2, .7, .2, 1) both;
}
.rentree-crayons__svg {
  display: block;
  overflow: visible;
}
@keyframes rentree-crayons-in {
  from { opacity: 0; transform: translateY(-14px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .rentree-crayons { animation: none; }
}
</style>
