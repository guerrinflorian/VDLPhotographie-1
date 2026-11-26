<template>
  <!-- Petit rameau de cerisier en fleurs posé sur la pointe du "V" du logo -->
  <svg class="printemps-sprig" viewBox="0 0 44 38" aria-hidden="true">
    <defs>
      <radialGradient id="printemps-logo-heart" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#E8879F" />
        <stop offset="100%" stop-color="#F6B9C7" stop-opacity="0" />
      </radialGradient>
      <g id="printemps-logo-bloom">
        <path
          v-for="k in 5"
          :key="k"
          :d="petal"
          :transform="`rotate(${(k - 1) * 72})`"
          fill="#FDEEF1"
          stroke="#EFA3B5"
          stroke-opacity="0.85"
          stroke-width="1"
          stroke-linejoin="round"
        />
        <circle r="6" fill="url(#printemps-logo-heart)" />
        <circle r="1.8" fill="#C8708A" />
      </g>
    </defs>
    <!-- tige -->
    <path d="M3 33 Q14 27 22 19 T40 8" fill="none" stroke="#8C6B5B" stroke-width="1.5" stroke-linecap="round" />
    <path d="M22 19 Q24 24 22 28" fill="none" stroke="#8C6B5B" stroke-width="1" stroke-linecap="round" />
    <!-- feuilles -->
    <g transform="translate(13 25) rotate(-65) scale(0.95)"><path :d="leaf" fill="#A9C596" /></g>
    <g transform="translate(30 13) rotate(35) scale(0.85)"><path :d="leaf" fill="#8FAE7E" /></g>
    <!-- bourgeon -->
    <g transform="translate(22 28) rotate(180)">
      <ellipse cx="0" cy="-2.3" rx="1.9" ry="3.1" fill="#F0B4C2" />
      <path d="M-2 -0.3 Q0 1.9 2 -0.3 Q0 -1.5 -2 -0.3 Z" fill="#8FAE7E" />
    </g>
    <!-- fleurs -->
    <use href="#printemps-logo-bloom" transform="translate(38 9) rotate(10) scale(0.5)" />
    <use href="#printemps-logo-bloom" transform="translate(22 19) rotate(40) scale(0.42)" />
  </svg>
</template>

<script>
import { PETAL, LEAF } from './blossom'

export default {
  name: 'PrintempsLogoDecor',
  data: () => ({ petal: PETAL, leaf: LEAF }),
}
</script>

<style scoped>
.printemps-sprig {
  position: absolute;
  width: 34px;
  top: -13px;
  left: -10px;
  transform-origin: 8% 90%;
  filter: drop-shadow(0 1px 1.5px rgba(140, 107, 91, 0.2));
  animation: printemps-sprig-in 0.9s cubic-bezier(.2, .8, .3, 1) 0.3s both;
  pointer-events: none;
}
@media (min-width: 1024px) {
  .printemps-sprig { width: 40px; top: -15px; left: -12px; }
}
@keyframes printemps-sprig-in {
  from { opacity: 0; transform: rotate(-12deg) scale(0.8); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .printemps-sprig { animation: none; }
}
</style>
