<template>
  <!-- Coins du hero : éventail de rayures façon art déco, arcs moutarde et médaillon à nœud papillon -->
  <div class="fdp-hero" aria-hidden="true">
    <svg
      v-for="c in corners"
      :key="c.k"
      :class="['fdp-hero__corner', `fdp-hero__corner--${c.k}`, { 'fdp-hero__corner--small': !c.big }]"
      viewBox="0 0 300 240"
    >
      <defs>
        <linearGradient :id="`fdp-hero-navy-${c.k}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4F7298" />
          <stop offset="100%" stop-color="#27405A" />
        </linearGradient>
        <linearGradient :id="`fdp-hero-gold-${c.k}`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EBC067" />
          <stop offset="100%" stop-color="#BE8A28" />
        </linearGradient>
      </defs>

      <!-- rayures en éventail -->
      <g stroke-linecap="round">
        <line
          v-for="(l, i) in fan"
          :key="'l' + i"
          x1="0" y1="0" :x2="l.x" :y2="l.y"
          :stroke="l.gold ? '#D9A441' : '#3E5C7E'"
          :stroke-opacity="l.gold ? 0.55 : 0.22"
          stroke-width="1"
        />
      </g>

      <!-- arcs concentriques -->
      <path d="M110 0 A110 110 0 0 1 0 110" fill="none" stroke="#D9A441" stroke-opacity="0.65" stroke-width="1.2" />
      <path d="M150 0 A150 150 0 0 1 0 150" fill="none" stroke="#3E5C7E" stroke-opacity="0.3" stroke-width="1" />
      <path d="M196 0 A196 196 0 0 1 0 196" fill="none" stroke="#D9A441" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="1 6" stroke-linecap="round" />

      <!-- losanges sur les arcs -->
      <path d="M106 99 L113 106 L106 113 L99 106 Z" fill="#D9A441" fill-opacity="0.85" />
      <path d="M139 20 L142 23 L139 26 L136 23 Z M23 139 L26 142 L23 145 L20 142 Z" fill="#3E5C7E" fill-opacity="0.5" />

      <!-- médaillon et nœud papillon (grands coins seulement) -->
      <g v-if="c.big">
        <circle cx="78" cy="78" r="33" fill="#FFFBF8" stroke="#D9A441" stroke-width="1.4" />
        <circle cx="78" cy="78" r="28.5" fill="none" stroke="#3E5C7E" stroke-opacity="0.45" stroke-width="0.7" />
        <g class="fdp-hero__bow" :style="{ transformOrigin: '78px 78px' }">
          <g transform="translate(78 78) scale(1.75)">
            <path d="M1.6 -1.3 C5.2 -6.6 9.8 -6.8 10.7 -5.3 C9.4 -2 9.4 2 10.7 5.3 C9.8 6.8 5.2 6.6 1.6 1.3 Z" :fill="`url(#fdp-hero-navy-${c.k})`" />
            <path d="M-1.6 -1.3 C-5.2 -6.6 -9.8 -6.8 -10.7 -5.3 C-9.4 -2 -9.4 2 -10.7 5.3 C-9.8 6.8 -5.2 6.6 -1.6 1.3 Z" :fill="`url(#fdp-hero-navy-${c.k})`" />
            <path d="M3 -0.7 L8.6 -3.8 M3 0.7 L8.6 3.8 M-3 -0.7 L-8.6 -3.8 M-3 0.7 L-8.6 3.8" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="0.5" stroke-linecap="round" />
            <rect x="-2.4" y="-3.2" width="4.8" height="6.4" rx="1.6" :fill="`url(#fdp-hero-gold-${c.k})`" />
            <path d="M-1 -2.2 V2.2" stroke="#fff" stroke-opacity="0.45" stroke-width="0.6" stroke-linecap="round" />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function makeFan() {
  const rand = rng(41)
  const lines = []
  for (let i = 0; i <= 14; i++) {
    const a = ((4 + i * 6) * Math.PI) / 180
    const len = 150 + rand() * 90
    lines.push({
      x: +(Math.cos(a) * len).toFixed(1),
      y: +(Math.sin(a) * len).toFixed(1),
      gold: i % 4 === 2,
    })
  }
  return lines
}

export default {
  name: 'FeteDesPeresHeroDecor',
  data: () => ({
    fan: makeFan(),
    corners: [
      { k: 'tl', big: true },
      { k: 'tr', big: true },
      { k: 'bl', big: false },
      { k: 'br', big: false },
    ],
  }),
}
</script>

<style scoped>
.fdp-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.fdp-hero__corner {
  position: absolute;
  width: clamp(150px, 24vw, 300px);
  height: auto;
  filter: drop-shadow(0 4px 6px rgba(30, 43, 58, 0.1));
  animation: fdp-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.fdp-hero__corner--small { width: clamp(100px, 15vw, 190px); opacity: 0.8; }
.fdp-hero__corner--tl { top: 0; left: 0; }
.fdp-hero__corner--tr { top: 0; right: 0; transform: scaleX(-1); animation-name: fdp-hero-in-tr; }
.fdp-hero__corner--bl { bottom: 0; left: 0; transform: scaleY(-1); animation-name: fdp-hero-in-bl; }
.fdp-hero__corner--br { bottom: 0; right: 0; transform: scale(-1, -1); animation-name: fdp-hero-in-br; }

.fdp-hero__bow {
  animation: fdp-hero-swing 5s ease-in-out infinite;
}

@keyframes fdp-hero-swing {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@keyframes fdp-hero-in {
  from { opacity: 0; transform: translateY(-14px); }
  to { opacity: 1; transform: none; }
}
@keyframes fdp-hero-in-tr {
  from { opacity: 0; transform: scaleX(-1) translateY(-14px); }
  to { opacity: 1; transform: scaleX(-1); }
}
@keyframes fdp-hero-in-bl {
  from { opacity: 0; transform: scaleY(-1) translateY(-14px); }
  to { opacity: 0.8; transform: scaleY(-1); }
}
@keyframes fdp-hero-in-br {
  from { opacity: 0; transform: scale(-1, -1) translateY(-14px); }
  to { opacity: 0.8; transform: scale(-1, -1); }
}
@media (max-width: 640px) {
  .fdp-hero__corner--bl, .fdp-hero__corner--br { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .fdp-hero__corner, .fdp-hero__bow { animation: none; }
}
</style>
