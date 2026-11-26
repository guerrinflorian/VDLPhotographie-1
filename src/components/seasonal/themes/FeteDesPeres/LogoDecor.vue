<template>
  <!-- Petit nœud papillon marine à pois moutarde, posé sur la pointe du "V" du logo -->
  <svg class="fdp-logo-bow" viewBox="-13 -9 26 18" aria-hidden="true">
    <defs>
      <linearGradient id="fdp-logo-navy" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4F7298" />
        <stop offset="100%" stop-color="#27405A" />
      </linearGradient>
      <linearGradient id="fdp-logo-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#EBC067" />
        <stop offset="100%" stop-color="#BE8A28" />
      </linearGradient>
    </defs>
    <!-- ailes -->
    <path d="M1.8 -1.5 C6 -7.6 11.2 -7.9 12.2 -6 C10.8 -2.2 10.8 2.2 12.2 6 C11.2 7.9 6 7.6 1.8 1.5 Z" fill="url(#fdp-logo-navy)" />
    <path d="M-1.8 -1.5 C-6 -7.6 -11.2 -7.9 -12.2 -6 C-10.8 -2.2 -10.8 2.2 -12.2 6 C-11.2 7.9 -6 7.6 -1.8 1.5 Z" fill="url(#fdp-logo-navy)" />
    <!-- plis -->
    <path d="M3.4 -0.8 L9.8 -4.3 M3.4 0.8 L9.8 4.3 M-3.4 -0.8 L-9.8 -4.3 M-3.4 0.8 L-9.8 4.3" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="0.55" stroke-linecap="round" />
    <!-- pois moutarde -->
    <g fill="#E3B24F">
      <circle cx="6.6" cy="-2.2" r="0.75" /><circle cx="8.6" cy="1" r="0.75" /><circle cx="5.6" cy="2.8" r="0.75" />
      <circle cx="-6.6" cy="-2.2" r="0.75" /><circle cx="-8.6" cy="1" r="0.75" /><circle cx="-5.6" cy="2.8" r="0.75" />
    </g>
    <!-- nœud central -->
    <rect x="-2.8" y="-3.7" width="5.6" height="7.4" rx="1.8" fill="url(#fdp-logo-gold)" />
    <path d="M-1.2 -2.6 V2.6" stroke="#fff" stroke-opacity="0.45" stroke-width="0.7" stroke-linecap="round" />
  </svg>
</template>

<script>
export default { name: 'FeteDesPeresLogoDecor' }
</script>

<style scoped>
.fdp-logo-bow {
  position: absolute;
  width: 36px;
  top: -9px;
  left: -10px;
  transform: rotate(-18deg);
  transform-origin: center;
  filter: drop-shadow(0 2px 2px rgba(30, 43, 58, 0.25));
  animation: fdp-logo-in 0.8s cubic-bezier(.3, 1.6, .5, 1) 0.3s both;
  pointer-events: none;
}
@media (min-width: 1024px) {
  .fdp-logo-bow { width: 42px; top: -11px; left: -12px; }
}
@keyframes fdp-logo-in {
  from { opacity: 0; transform: translateY(-14px) rotate(-40deg) scale(0.7); }
  to { opacity: 1; transform: rotate(-18deg); }
}
@media (prefers-reduced-motion: reduce) {
  .fdp-logo-bow { animation: none; }
}
</style>
