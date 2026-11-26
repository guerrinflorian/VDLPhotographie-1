<template>
  <!-- Mini mitre d'évêque rouge et or posée sur le "V" du logo -->
  <svg class="nicolas-mitre" viewBox="0 0 48 60" aria-hidden="true">
    <defs>
      <linearGradient id="nicolas-mitre-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#C4453F" />
        <stop offset="100%" stop-color="#86231F" />
      </linearGradient>
      <linearGradient id="nicolas-mitre-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F2D27A" />
        <stop offset="100%" stop-color="#C99A33" />
      </linearGradient>
    </defs>
    <!-- fanons -->
    <path d="M30 46 L36 57 L33 55 L30 58 L27 46 Z" fill="#86231F" />
    <path d="M29.5 58 L36.5 57" stroke="#D4A84A" stroke-width="1.2" stroke-linecap="round" fill="none" />
    <!-- corps -->
    <path d="M7 46 L9 22 C10 12 16 6 24 2 C32 6 38 12 39 22 L41 46 Z" fill="url(#nicolas-mitre-red)" />
    <!-- bande verticale et croix -->
    <path d="M21 4.5 L27 4.5 L27 46 L21 46 Z" fill="url(#nicolas-mitre-gold)" />
    <path d="M24 11 L24 26 M19 16 L29 16" stroke="#A8322D" stroke-width="2" stroke-linecap="round" fill="none" />
    <path d="M9 22 C10 12 16 6 24 2 C32 6 38 12 39 22" fill="none" stroke="#D4A84A" stroke-width="1.1" stroke-linecap="round" />
    <!-- galon de base -->
    <path d="M6.5 37 L41.5 37 L41 46 L7 46 Z" fill="url(#nicolas-mitre-gold)" />
    <circle cx="12" cy="41.5" r="1.1" fill="#FFF3DC" />
    <circle cx="18" cy="41.5" r="1.1" fill="#FFF3DC" />
    <circle cx="30" cy="41.5" r="1.1" fill="#FFF3DC" />
    <circle cx="36" cy="41.5" r="1.1" fill="#FFF3DC" />
    <!-- étincelle -->
    <path class="nicolas-mitre__spark" d="M42 6 C42.4 8.6 43.4 9.6 46 10 C43.4 10.4 42.4 11.4 42 14 C41.6 11.4 40.6 10.4 38 10 C40.6 9.6 41.6 8.6 42 6 Z" fill="#D4A84A" />
  </svg>
</template>

<script>
export default { name: 'SaintNicolasLogoDecor' }
</script>

<style scoped>
.nicolas-mitre {
  position: absolute;
  width: 29px;
  top: -16px;
  left: -8px;
  transform: rotate(-14deg);
  transform-origin: 40% 80%;
  filter: drop-shadow(0 2px 2px rgba(90, 26, 23, 0.25));
  animation: nicolas-mitre-in 0.9s cubic-bezier(.3, 1.6, .5, 1) 0.3s both;
  pointer-events: none;
  overflow: visible;
}
.nicolas-mitre__spark {
  transform-box: fill-box;
  transform-origin: center;
  animation: nicolas-mitre-spark 3s ease-in-out 1.2s infinite;
}
@media (min-width: 1024px) {
  .nicolas-mitre { width: 35px; top: -19px; left: -10px; }
}
@keyframes nicolas-mitre-in {
  from { opacity: 0; transform: translateY(-18px) rotate(-30deg); }
  to { opacity: 1; transform: rotate(-14deg); }
}
@keyframes nicolas-mitre-spark {
  0%, 100% { opacity: 0.25; transform: scale(0.5) rotate(0deg); }
  50% { opacity: 1; transform: scale(1) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) {
  .nicolas-mitre, .nicolas-mitre__spark { animation: none; }
}
</style>
