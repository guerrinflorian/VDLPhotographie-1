<template>
  <!-- Deux petits cœurs, l'un plein l'autre au trait, posés sur la pointe du "V" -->
  <svg class="valentin-hearts" viewBox="0 0 48 44" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="valentin-logo-rasp" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E07A8C" />
        <stop offset="100%" stop-color="#A3445A" />
      </linearGradient>
    </defs>
    <!-- petit cœur au trait -->
    <g transform="translate(24 -2) scale(1.1) rotate(14 12 12)">
      <path
        class="valentin-hearts__small"
        d="M12 21 C12 21 3 14.5 3 8.5 C3 5.4 5.4 3 8.2 3 C9.9 3 11.4 3.9 12 5.2 C12.6 3.9 14.1 3 15.8 3 C18.6 3 21 5.4 21 8.5 C21 14.5 12 21 12 21 Z"
        fill="none"
        stroke="#C25B6E"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
    </g>
    <!-- cœur plein -->
    <path
      class="valentin-hearts__big"
      transform="translate(1 12) scale(1.5) rotate(-14 12 12)"
      d="M12 21 C12 21 3 14.5 3 8.5 C3 5.4 5.4 3 8.2 3 C9.9 3 11.4 3.9 12 5.2 C12.6 3.9 14.1 3 15.8 3 C18.6 3 21 5.4 21 8.5 C21 14.5 12 21 12 21 Z"
      fill="url(#valentin-logo-rasp)"
    />
    <!-- reflet -->
    <path d="M9 24 C8.2 21.5 9.6 19.6 11.6 19.2" fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1.4" stroke-linecap="round" />
  </svg>
</template>

<script>
export default { name: 'SaintValentinLogoDecor' }
</script>

<style scoped>
.valentin-hearts {
  position: absolute;
  width: 32px;
  top: -14px;
  left: -12px;
  overflow: visible;
  pointer-events: none;
  filter: drop-shadow(0 2px 2px rgba(163, 68, 90, 0.25));
  animation: valentin-hearts-in 0.8s cubic-bezier(.3, 1.5, .5, 1) 0.3s both;
}
@media (min-width: 1024px) {
  .valentin-hearts { width: 40px; top: -17px; left: -15px; }
}
.valentin-hearts__small {
  animation: valentin-hearts-float 4s ease-in-out 0.6s infinite;
}
@keyframes valentin-hearts-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-2.2px); }
}
@keyframes valentin-hearts-in {
  from { opacity: 0; transform: translateY(-14px) scale(0.6); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .valentin-hearts, .valentin-hearts__small { animation: none; }
}
</style>
