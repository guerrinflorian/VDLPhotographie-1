<template>
  <!-- Petit éclat doré (étoile à quatre branches et deux étincelles) posé sur la pointe du "V" -->
  <svg class="nouvelan-spark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="nouvelan-spark-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F6DD97" />
        <stop offset="55%" stop-color="#E9C46A" />
        <stop offset="100%" stop-color="#B8913F" />
      </linearGradient>
    </defs>
    <!-- grande étoile -->
    <path
      class="nouvelan-spark__big"
      d="M20 4 C21.6 15 25 18.4 36 20 C25 21.6 21.6 25 20 36 C18.4 25 15 21.6 4 20 C15 18.4 18.4 15 20 4 Z"
      fill="url(#nouvelan-spark-gold)"
    />
    <!-- étincelles -->
    <path
      class="nouvelan-spark__small nouvelan-spark__small--a"
      d="M38 22 C38.5 26 40 27.5 44 28 C40 28.5 38.5 30 38 34 C37.5 30 36 28.5 32 28 C36 27.5 37.5 26 38 22 Z"
      fill="#E9C46A"
    />
    <path
      class="nouvelan-spark__small nouvelan-spark__small--b"
      d="M33 3 C33.3 5.6 34.4 6.7 37 7 C34.4 7.3 33.3 8.4 33 11 C32.7 8.4 31.6 7.3 29 7 C31.6 6.7 32.7 5.6 33 3 Z"
      fill="#B8913F"
    />
  </svg>
</template>

<script>
export default { name: 'NouvelAnLogoDecor' }
</script>

<style scoped>
.nouvelan-spark {
  position: absolute;
  width: 30px;
  top: -12px;
  left: -12px;
  filter: drop-shadow(0 1px 2px rgba(148, 114, 44, 0.35));
  pointer-events: none;
  animation: nouvelan-spark-in 0.8s cubic-bezier(.3, 1.4, .5, 1) 0.3s both;
}
@media (min-width: 1024px) {
  .nouvelan-spark { width: 38px; top: -15px; left: -15px; }
}
.nouvelan-spark__big,
.nouvelan-spark__small {
  transform-box: fill-box;
  transform-origin: center;
}
.nouvelan-spark__big { animation: nouvelan-spark-pulse 3.6s ease-in-out infinite; }
.nouvelan-spark__small--a { animation: nouvelan-spark-pulse 3.6s ease-in-out 1.2s infinite; }
.nouvelan-spark__small--b { animation: nouvelan-spark-pulse 3.6s ease-in-out 2.2s infinite; }
@keyframes nouvelan-spark-pulse {
  0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
  50% { opacity: 0.55; transform: scale(0.8) rotate(20deg); }
}
@keyframes nouvelan-spark-in {
  from { opacity: 0; transform: scale(0.4) rotate(-40deg); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nouvelan-spark,
  .nouvelan-spark__big,
  .nouvelan-spark__small { animation: none; }
}
</style>
