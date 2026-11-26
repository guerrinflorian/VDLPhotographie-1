<template>
  <!-- Petite pomme rouge (cadeau de la maîtresse) posée sur la pointe du "V" du logo -->
  <svg class="rentree-apple" viewBox="0 0 48 52" aria-hidden="true">
    <defs>
      <radialGradient id="rentree-logo-apple" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#E5705C" />
        <stop offset="55%" stop-color="#C0503F" />
        <stop offset="100%" stop-color="#8E2E22" />
      </radialGradient>
      <linearGradient id="rentree-logo-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6E9A62" />
        <stop offset="100%" stop-color="#3F6B49" />
      </linearGradient>
    </defs>
    <!-- corps -->
    <path d="M24 15 C18 8 6 10 5 24 C4 38 14 50 22 49 C24 48.5 24.6 48 26 48 C27.4 48 28 48.5 30 49 C38 50 46 38 44 24 C42 10 30 8 24 15 Z" fill="url(#rentree-logo-apple)" />
    <!-- reflet -->
    <path d="M11 20 C12 15 16 13 19 13.5" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="2.2" stroke-linecap="round" />
    <!-- queue -->
    <path d="M24 15 C24 10 25.5 6 28 3" fill="none" stroke="#5B3A22" stroke-width="2.4" stroke-linecap="round" />
    <!-- feuille -->
    <g class="rentree-apple__leaf">
      <path d="M26 10 C30 3 38 3 41 6 C38 12 31 13 26 10 Z" fill="url(#rentree-logo-leaf)" />
      <path d="M27.5 9.5 C31 7.5 35 6.5 39 6" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.8" stroke-linecap="round" />
    </g>
  </svg>
</template>

<script>
export default { name: 'RentreeLogoDecor' }
</script>

<style scoped>
.rentree-apple {
  position: absolute;
  width: 28px;
  top: -10px;
  left: -10px;
  transform: rotate(-14deg);
  transform-origin: 50% 80%;
  filter: drop-shadow(0 2px 2px rgba(47, 69, 56, 0.28));
  animation: rentree-apple-in 0.8s cubic-bezier(.3, 1.6, .5, 1) 0.3s both;
  pointer-events: none;
}
.rentree-apple__leaf {
  transform-origin: 26px 10px;
  animation: rentree-apple-leaf 4s ease-in-out infinite;
}
@media (min-width: 1024px) {
  .rentree-apple { width: 34px; top: -12px; left: -12px; }
}
@keyframes rentree-apple-in {
  from { opacity: 0; transform: translateY(-18px) rotate(-30deg); }
  to { opacity: 1; transform: rotate(-14deg); }
}
@keyframes rentree-apple-leaf {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(5deg); }
}
@media (prefers-reduced-motion: reduce) {
  .rentree-apple, .rentree-apple__leaf { animation: none; }
}
</style>
