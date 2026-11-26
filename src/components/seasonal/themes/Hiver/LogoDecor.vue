<template>
  <!-- Fin flocon de givre posé sur la pointe du "V" -->
  <svg class="hiver-flake" viewBox="-20 -20 40 40" aria-hidden="true" focusable="false">
    <g class="hiver-flake__body" fill="none" stroke="#7C9CB4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <g v-for="a in [0, 60, 120]" :key="a" :transform="`rotate(${a})`">
        <line x1="0" y1="-17" x2="0" y2="17" />
        <path d="M-4 -12.5 L0 -8.5 L4 -12.5 M-4 12.5 L0 8.5 L4 12.5" />
        <path d="M-2.6 -5 L0 -2.6 L2.6 -5 M-2.6 5 L0 2.6 L2.6 5" stroke-width="1" />
      </g>
      <circle r="2.2" fill="#EAF2F8" stroke-width="1.1" />
    </g>
  </svg>
</template>

<script>
export default { name: 'HiverLogoDecor' }
</script>

<style scoped>
.hiver-flake {
  position: absolute;
  width: 32px;
  top: -13px;
  left: -13px;
  pointer-events: none;
  filter: drop-shadow(0 0 3px rgba(191, 211, 226, 0.9));
  animation: hiver-flake-in 0.9s cubic-bezier(.2, .7, .2, 1) 0.3s both;
}
.hiver-flake__body {
  transform-box: fill-box;
  transform-origin: center;
  animation: hiver-flake-turn 40s linear infinite;
}
@media (min-width: 1024px) {
  .hiver-flake { width: 38px; top: -15px; left: -15px; }
}
@keyframes hiver-flake-turn {
  to { transform: rotate(360deg); }
}
@keyframes hiver-flake-in {
  from { opacity: 0; transform: translateY(-10px) scale(0.6); }
  to { opacity: 0.95; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hiver-flake, .hiver-flake__body { animation: none; }
}
</style>
