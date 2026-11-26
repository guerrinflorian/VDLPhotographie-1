<template>
  <!-- Petit bonnet de Noël posé sur le "V" du logo -->
  <svg class="noel-hat" viewBox="0 0 64 52" aria-hidden="true">
    <defs>
      <linearGradient id="noel-hat-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#C94A43" />
        <stop offset="100%" stop-color="#8E2622" />
      </linearGradient>
      <radialGradient id="noel-hat-fur" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="100%" stop-color="#E9E4DC" />
      </radialGradient>
    </defs>
    <!-- corps du bonnet -->
    <path d="M8 40 C10 24 20 9 36 6 C46 4 54 9 57 18 C52 14 46 13 42 17 C38 22 44 32 48 40 Z" fill="url(#noel-hat-red)" />
    <path d="M36 6 C46 4 54 9 57 18 C54 16 50 15 47 15.5" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5" />
    <!-- fourrure -->
    <rect x="4" y="37" width="48" height="11" rx="5.5" fill="url(#noel-hat-fur)" />
    <!-- pompon -->
    <circle cx="57" cy="20" r="6" fill="url(#noel-hat-fur)" />
  </svg>
</template>

<script>
export default { name: 'NoelLogoDecor' }
</script>

<style scoped>
.noel-hat {
  position: absolute;
  width: 32px;
  top: -5px;
  left: -6px;
  transform: rotate(-22deg);
  transform-origin: 30% 80%;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.18));
  animation: noel-hat-in 0.8s cubic-bezier(.3, 1.6, .5, 1) 0.3s both;
  pointer-events: none;
}
@media (min-width: 1024px) {
  .noel-hat { width: 38px; top: -6px; left: -7px; }
}
@keyframes noel-hat-in {
  from { opacity: 0; transform: translateY(-18px) rotate(-40deg); }
  to { opacity: 1; transform: rotate(-22deg); }
}
@media (prefers-reduced-motion: reduce) {
  .noel-hat { animation: none; }
}
</style>
