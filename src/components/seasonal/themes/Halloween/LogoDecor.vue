<template>
  <!-- Petit chapeau de sorcière posé sur le "V" du logo -->
  <svg class="halloween-hat" viewBox="0 0 64 56" aria-hidden="true">
    <defs>
      <linearGradient id="halloween-hat-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4A3266" />
        <stop offset="100%" stop-color="#241632" />
      </linearGradient>
      <clipPath id="halloween-hat-clip">
        <path d="M15 45 C19 36 22 24 27 14 C29 9 32 6 36 5 C41 4 46 6 49 10 C45 8 41 8 39 11 C36 16 37 33 46 45 Z" />
      </clipPath>
    </defs>
    <!-- bord -->
    <ellipse cx="30.5" cy="46" rx="27" ry="6.2" fill="url(#halloween-hat-body)" />
    <ellipse cx="30.5" cy="44.6" rx="27" ry="5.6" fill="none" stroke="#8E5DB8" stroke-opacity="0.35" stroke-width="0.8" />
    <!-- cône à la pointe recourbée -->
    <path d="M15 45 C19 36 22 24 27 14 C29 9 32 6 36 5 C41 4 46 6 49 10 C45 8 41 8 39 11 C36 16 37 33 46 45 Z" fill="url(#halloween-hat-body)" />
    <g clip-path="url(#halloween-hat-clip)">
      <!-- ruban orange -->
      <path d="M10 37.5 C22 41.5 38 41.5 52 37.5 L52 46 C38 50 22 50 10 46 Z" fill="#E07B24" />
      <path d="M10 37.5 C22 41.5 38 41.5 52 37.5" fill="none" stroke="#F6A956" stroke-width="1" />
      <!-- reflet -->
      <path d="M22 30 C24 24 26 19 29 14" fill="none" stroke="#B48AD8" stroke-opacity="0.45" stroke-width="1.6" stroke-linecap="round" />
    </g>
    <!-- boucle dorée -->
    <rect x="27" y="39" width="8" height="7" rx="1.2" fill="none" stroke="#E9C46A" stroke-width="1.6" />
    <!-- étincelle -->
    <path d="M54 12 C54.4 14.6 55.4 15.6 58 16 C55.4 16.4 54.4 17.4 54 20 C53.6 17.4 52.6 16.4 50 16 C52.6 15.6 53.6 14.6 54 12 Z" fill="#B48AD8" class="halloween-hat__spark" />
  </svg>
</template>

<script>
export default { name: 'HalloweenLogoDecor' }
</script>

<style scoped>
.halloween-hat {
  position: absolute;
  width: 36px;
  top: -13px;
  left: -10px;
  transform: rotate(-18deg);
  transform-origin: 30% 80%;
  filter: drop-shadow(0 2px 2px rgba(43, 29, 58, 0.25));
  animation: halloween-hat-in 0.9s cubic-bezier(.3, 1.6, .5, 1) 0.3s both;
  pointer-events: none;
  overflow: visible;
}
.halloween-hat__spark {
  transform-box: fill-box;
  transform-origin: center;
  animation: halloween-hat-spark 3s ease-in-out 1.2s infinite;
}
@media (min-width: 1024px) {
  .halloween-hat { width: 43px; top: -16px; left: -12px; }
}
@keyframes halloween-hat-in {
  from { opacity: 0; transform: translateY(-18px) rotate(-38deg); }
  to { opacity: 1; transform: rotate(-18deg); }
}
@keyframes halloween-hat-spark {
  0%, 100% { opacity: 0.2; transform: scale(0.5) rotate(0deg); }
  50% { opacity: 1; transform: scale(1) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) {
  .halloween-hat, .halloween-hat__spark { animation: none; }
}
</style>
