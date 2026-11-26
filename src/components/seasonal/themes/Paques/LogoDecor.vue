<template>
  <!-- Petites oreilles de lapin qui dépassent derrière la pointe du "V" du logo -->
  <svg class="paques-ears" viewBox="0 0 40 34" aria-hidden="true">
    <defs>
      <linearGradient id="paques-ears-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" />
        <stop offset="0.6" stop-color="#fff" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <mask id="paques-ears-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="34">
        <rect width="40" height="34" fill="url(#paques-ears-fade)" />
      </mask>
    </defs>
    <g mask="url(#paques-ears-mask)">
      <!-- oreille gauche -->
      <g class="paques-ears__ear paques-ears__ear--l">
        <ellipse cx="8.5" cy="18" rx="4.8" ry="16" transform="rotate(-11 8.5 18)" fill="#E3D8EF" stroke="#B39BC8" stroke-width="0.9" />
        <ellipse cx="8.2" cy="18.5" rx="2.2" ry="11.5" transform="rotate(-11 8.5 18)" fill="#F4C6CF" />
      </g>
      <!-- oreille droite -->
      <g class="paques-ears__ear paques-ears__ear--r">
        <ellipse cx="20" cy="18" rx="4.8" ry="16" transform="rotate(10 20 18)" fill="#E3D8EF" stroke="#B39BC8" stroke-width="0.9" />
        <ellipse cx="20.3" cy="18.5" rx="2.2" ry="11.5" transform="rotate(10 20 18)" fill="#F4C6CF" />
      </g>
    </g>
  </svg>
</template>

<script>
export default { name: 'PaquesLogoDecor' }
</script>

<style scoped>
.paques-ears {
  position: absolute;
  width: 34px;
  top: -15px;
  left: -3px;
  filter: drop-shadow(0 1px 1.5px rgba(61, 53, 80, 0.15));
  animation: paques-ears-in 0.8s cubic-bezier(.3, 1.4, .5, 1) 0.3s both;
  pointer-events: none;
}
@media (min-width: 1024px) {
  .paques-ears { width: 40px; top: -16px; left: -4px; }
}
.paques-ears__ear {
  animation: paques-ears-twitch 6s ease-in-out infinite;
}
.paques-ears__ear--l { transform-origin: 9px 32px; }
.paques-ears__ear--r { transform-origin: 19px 32px; animation-delay: 0.5s; }
@keyframes paques-ears-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@keyframes paques-ears-twitch {
  0%, 86%, 100% { transform: rotate(0deg); }
  91% { transform: rotate(-5deg); }
  96% { transform: rotate(2deg); }
}
@media (prefers-reduced-motion: reduce) {
  .paques-ears, .paques-ears__ear { animation: none; }
}
</style>
