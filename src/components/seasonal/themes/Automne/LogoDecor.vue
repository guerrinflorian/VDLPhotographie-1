<template>
  <!-- Feuille d'érable rousse posée sur la pointe du "V" du logo -->
  <svg class="automne-logo" viewBox="-16 -18 32 36" aria-hidden="true">
    <defs>
      <linearGradient id="automne-logo-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D9843A" />
        <stop offset="55%" stop-color="#B8642E" />
        <stop offset="100%" stop-color="#8E2F2A" />
      </linearGradient>
    </defs>
    <g class="automne-logo__leaf">
      <path :d="maple.d" fill="url(#automne-logo-leaf)" stroke="#7A2E26" stroke-opacity="0.35" stroke-width="0.5" stroke-linejoin="round" />
      <path :d="maple.vein" fill="none" stroke="#4A2618" stroke-opacity="0.38" stroke-width="0.6" stroke-linecap="round" />
    </g>
  </svg>
</template>

<script>
import { LEAF_KINDS } from './shapes'

export default {
  name: 'AutomneLogoDecor',
  data: () => ({ maple: LEAF_KINDS.maple }),
}
</script>

<style scoped>
.automne-logo {
  position: absolute;
  width: 32px;
  top: -14px;
  left: -10px;
  transform: rotate(-28deg);
  filter: drop-shadow(0 2px 2px rgba(74, 38, 24, 0.22));
  animation: automne-logo-fall 1.4s cubic-bezier(.3, .9, .4, 1) 0.3s both;
  pointer-events: none;
  overflow: visible;
}
.automne-logo__leaf {
  transform-origin: 0 11px;
  animation: automne-logo-rock 6s ease-in-out 2s infinite;
}
@media (min-width: 1024px) {
  .automne-logo { width: 38px; top: -17px; left: -12px; }
}
@keyframes automne-logo-fall {
  0% { opacity: 0; transform: translate(10px, -26px) rotate(40deg); }
  60% { opacity: 1; transform: translate(-2px, 2px) rotate(-34deg); }
  100% { opacity: 1; transform: rotate(-28deg); }
}
@keyframes automne-logo-rock {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(5deg); }
}
@media (prefers-reduced-motion: reduce) {
  .automne-logo, .automne-logo__leaf { animation: none; }
}
</style>
