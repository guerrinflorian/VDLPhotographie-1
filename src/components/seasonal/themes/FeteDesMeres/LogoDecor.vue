<template>
  <!-- Mini pivoine au trait posée sur la pointe du "V" du logo, avec deux feuilles et un petit cœur -->
  <svg class="fdm-corsage" viewBox="0 0 44 40" aria-hidden="true">
    <!-- feuilles -->
    <g transform="translate(17 19) rotate(150) scale(0.95)"><path :d="leaf" fill="#A9B79A" /></g>
    <g transform="translate(17 19) rotate(95) scale(0.8)"><path :d="leaf" fill="#97A98A" /></g>
    <!-- pivoine -->
    <g transform="translate(17 15) scale(0.34)">
      <path
        v-for="(l, i) in layers"
        :key="i"
        :d="l.d"
        :fill="l.fill"
        stroke="#D98A7A"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
      <path :d="core" fill="none" stroke="#B9604F" stroke-width="2.4" stroke-linecap="round" />
    </g>
    <!-- petit cœur -->
    <path :d="heart" transform="translate(37 9) rotate(14) scale(0.5)" fill="#F6C9B5" stroke="#D98A7A" stroke-width="1.8" stroke-linejoin="round" />
  </svg>
</template>

<script>
import { peonyLayers, PEONY_CORE, HEART, LEAF } from './flora'

export default {
  name: 'FeteDesMeresLogoDecor',
  data: () => ({ layers: peonyLayers(7, 1), core: PEONY_CORE, heart: HEART, leaf: LEAF }),
}
</script>

<style scoped>
.fdm-corsage {
  position: absolute;
  width: 34px;
  top: -14px;
  left: -12px;
  transform-origin: 45% 60%;
  filter: drop-shadow(0 1px 1.5px rgba(190, 111, 95, 0.25));
  animation: fdm-corsage-in 0.9s cubic-bezier(.3, 1.5, .5, 1) 0.3s both;
  pointer-events: none;
}
@media (min-width: 1024px) {
  .fdm-corsage { width: 40px; top: -16px; left: -14px; }
}
@keyframes fdm-corsage-in {
  from { opacity: 0; transform: scale(0.5) rotate(-30deg); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .fdm-corsage { animation: none; }
}
</style>
