<template>
  <!-- Petit soleil au trait doré posé sur la pointe du "V" du logo -->
  <svg class="ete-sun" viewBox="-20 -20 40 40" aria-hidden="true">
    <defs>
      <radialGradient id="ete-logo-sun" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#FBE2A0" />
        <stop offset="100%" stop-color="#E0A43B" />
      </radialGradient>
    </defs>
    <g class="ete-sun__rays" stroke="#E0A43B" stroke-width="1.5" stroke-linecap="round">
      <line v-for="a in angles" :key="a" :x1="0" :y1="-10" :x2="0" :y2="a % 60 === 0 ? -17 : -14" :transform="`rotate(${a})`" />
    </g>
    <circle r="7" fill="url(#ete-logo-sun)" fill-opacity="0.85" stroke="#C08726" stroke-width="1.2" />
  </svg>
</template>

<script>
export default {
  name: 'EteLogoDecor',
  data: () => ({ angles: Array.from({ length: 12 }, (_, i) => i * 30) }),
}
</script>

<style scoped>
.ete-sun {
  position: absolute;
  width: 34px;
  top: -13px;
  left: -12px;
  filter: drop-shadow(0 1px 2px rgba(192, 135, 38, 0.35));
  animation: ete-sun-in 0.8s cubic-bezier(.3, 1.4, .5, 1) 0.3s both;
  pointer-events: none;
}
.ete-sun__rays {
  animation: ete-sun-spin 40s linear infinite;
}
@media (min-width: 1024px) {
  .ete-sun { width: 40px; top: -15px; left: -14px; }
}
@keyframes ete-sun-in {
  from { opacity: 0; transform: scale(0.4) rotate(-40deg); }
  to { opacity: 1; transform: none; }
}
@keyframes ete-sun-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .ete-sun, .ete-sun__rays { animation: none; }
}
</style>
