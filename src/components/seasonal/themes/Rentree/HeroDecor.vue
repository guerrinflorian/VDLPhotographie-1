<template>
  <!-- Coins du hero : feuille à carreaux et crayons en éventail, pomme et étoiles à la craie, règle en kraft -->
  <div class="rentree-hero" aria-hidden="true">
    <!-- haut gauche : feuille à carreaux + crayons -->
    <svg class="rentree-hero__corner rentree-hero__sheet" viewBox="0 0 300 240">
      <defs>
        <pattern id="rentree-hero-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0 H0 V12" fill="none" stroke="#7E9AB0" stroke-opacity="0.38" stroke-width="0.7" />
        </pattern>
        <symbol id="rentree-hero-pencil" viewBox="0 0 122 10">
          <rect x="0" y="0.5" width="6" height="9" rx="2.5" fill="#E7A8A0" />
          <rect x="6" y="0" width="9" height="10" fill="#C7CBCE" />
          <path d="M8.5 0 V10 M12 0 V10" stroke="#8F959A" stroke-width="0.6" />
          <rect x="15" y="0" width="86" height="10" fill="currentColor" />
          <rect x="15" y="1.4" width="86" height="1.6" fill="#fff" fill-opacity="0.3" />
          <rect x="15" y="6.8" width="86" height="3.2" fill="#000" fill-opacity="0.15" />
          <path d="M101 0 L101 10 L121 5 Z" fill="#EBCFA4" />
          <path d="M101 10 L121 5 L101 6.5 Z" fill="#C9A777" />
          <path d="M113.6 3.3 L113.6 6.7 L121 5 Z" fill="#2F3A33" />
        </symbol>
      </defs>
      <g transform="rotate(-7 60 60)">
        <rect x="-50" y="-40" width="225" height="190" fill="#FFFEFB" stroke="#A9BCC8" stroke-width="0.8" />
        <rect x="-50" y="-40" width="225" height="190" fill="url(#rentree-hero-grid)" />
        <line x1="-8" y1="-40" x2="-8" y2="150" stroke="#C0503F" stroke-opacity="0.55" stroke-width="1" />
      </g>
      <g v-for="(p, i) in pencils" :key="i" :transform="`translate(${p.x} ${p.y}) rotate(${p.a})`">
        <use href="#rentree-hero-pencil" width="122" height="10" :style="{ color: p.c }" />
      </g>
    </svg>

    <!-- haut droit : pomme + étoiles à la craie -->
    <svg class="rentree-hero__corner rentree-hero__apple-corner" viewBox="0 0 300 240">
      <defs>
        <radialGradient id="rentree-hero-apple" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#E5705C" />
          <stop offset="55%" stop-color="#C0503F" />
          <stop offset="100%" stop-color="#8E2E22" />
        </radialGradient>
        <linearGradient id="rentree-hero-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6E9A62" />
          <stop offset="100%" stop-color="#3F6B49" />
        </linearGradient>
        <filter id="rentree-chalk-tr" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" />
        </filter>
      </defs>

      <g class="rentree-hero__chalk" filter="url(#rentree-chalk-tr)" fill="none" stroke="#2F4538" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path v-for="(s, i) in starsTop" :key="'s' + i" :d="s" class="rentree-hero__star" :style="{ animationDelay: i * 0.9 + 's' }" />
        <path :d="spiral" stroke-dasharray="5 3" />
      </g>

      <g transform="translate(232 72) rotate(8)">
        <g class="rentree-hero__apple">
          <g transform="scale(1.5) translate(-24 -28)">
            <path d="M24 15 C18 8 6 10 5 24 C4 38 14 50 22 49 C24 48.5 24.6 48 26 48 C27.4 48 28 48.5 30 49 C38 50 46 38 44 24 C42 10 30 8 24 15 Z" fill="url(#rentree-hero-apple)" />
            <path d="M11 20 C12 15 16 13 19 13.5" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="2.2" stroke-linecap="round" />
            <path d="M24 15 C24 10 25.5 6 28 3" fill="none" stroke="#5B3A22" stroke-width="2.4" stroke-linecap="round" />
            <g class="rentree-hero__leaf">
              <path d="M26 10 C30 3 38 3 41 6 C38 12 31 13 26 10 Z" fill="url(#rentree-hero-leaf)" />
              <path d="M27.5 9.5 C31 7.5 35 6.5 39 6" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.8" stroke-linecap="round" />
            </g>
          </g>
        </g>
      </g>
    </svg>

    <!-- bas gauche : règle en kraft -->
    <svg class="rentree-hero__ruler" viewBox="0 0 360 36">
      <defs>
        <linearGradient id="rentree-hero-kraft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8D1A6" />
          <stop offset="100%" stop-color="#C9A777" />
        </linearGradient>
      </defs>
      <rect x="0" y="3" width="356" height="30" rx="3" fill="url(#rentree-hero-kraft)" />
      <path :d="ticks" fill="none" stroke="#5B4A30" stroke-opacity="0.65" stroke-width="0.7" />
      <path d="M0 5.5 H356" stroke="#fff" stroke-opacity="0.35" stroke-width="0.8" />
    </svg>

    <!-- bas droit : étoiles et boucle à la craie -->
    <svg class="rentree-hero__corner rentree-hero__chalk-br" viewBox="0 0 200 120">
      <defs>
        <filter id="rentree-chalk-br" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" />
        </filter>
      </defs>
      <g filter="url(#rentree-chalk-br)" fill="none" stroke="#2F4538" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path v-for="(s, i) in starsBottom" :key="'b' + i" :d="s" class="rentree-hero__star" :style="{ animationDelay: 0.5 + i * 1.1 + 's' }" />
        <path d="M8 104 C50 74 84 112 128 84 S186 66 194 92" stroke-dasharray="5 3" />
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

const r1 = n => Math.round(n * 10) / 10

// Étoile à cinq branches légèrement tremblée, comme tracée à la craie
function star(cx, cy, R, rand) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const r = (i % 2 ? R * 0.45 : R) * (1 + (rand() - 0.5) * 0.12)
    pts.push(`${r1(cx + Math.cos(a) * r)} ${r1(cy + Math.sin(a) * r)}`)
  }
  return `M${pts.join(' L')} Z`
}

// Petite spirale à la craie
function spiralPath(cx, cy) {
  const pts = []
  for (let i = 0; i <= 40; i++) {
    const a = i * 0.45
    const r = 1.5 + i * 0.42
    pts.push(`${r1(cx + Math.cos(a) * r)} ${r1(cy + Math.sin(a) * r)}`)
  }
  return `M${pts.join(' L')}`
}

// Graduations de la règle
function rulerTicks() {
  let d = ''
  for (let i = 0; i <= 58; i++) {
    const x = r1(8 + i * 6)
    const len = i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6
    d += `M${x} 33 V${33 - len} `
  }
  return d.trim()
}

export default {
  name: 'RentreeHeroDecor',
  data() {
    const rand = rng(29)
    return {
      pencils: [
        { x: 14, y: 20, a: 34, c: '#C0503F' },
        { x: 6, y: 62, a: 20, c: '#E8C35A' },
        { x: 44, y: 6, a: 50, c: '#4F7A62' },
      ],
      starsTop: [star(128, 34, 13, rand), star(262, 168, 16, rand), star(186, 118, 9, rand)],
      spiral: spiralPath(150, 188),
      starsBottom: [star(70, 38, 14, rand), star(150, 30, 9, rand), star(176, 62, 12, rand)],
      ticks: rulerTicks(),
    }
  },
}
</script>

<style scoped>
.rentree-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.rentree-hero__corner {
  position: absolute;
  width: clamp(170px, 26vw, 340px);
  height: auto;
}
.rentree-hero__sheet {
  top: 0;
  left: 0;
  filter: drop-shadow(0 6px 8px rgba(47, 69, 56, 0.18));
  animation: rentree-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.rentree-hero__apple-corner {
  top: 0;
  right: 0;
  filter: drop-shadow(0 5px 6px rgba(47, 69, 56, 0.16));
  animation: rentree-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) 0.15s both;
}
.rentree-hero__apple {
  transform-origin: 0 0;
  animation: rentree-hero-sway 6s ease-in-out infinite;
}
.rentree-hero__leaf {
  transform-origin: 26px 10px;
  animation: rentree-hero-leaf 4s ease-in-out infinite;
}
.rentree-hero__star {
  opacity: 0.55;
  animation: rentree-hero-twinkle 3.6s ease-in-out infinite;
}
.rentree-hero__ruler {
  position: absolute;
  left: -16px;
  bottom: clamp(10px, 2vw, 26px);
  width: clamp(190px, 30vw, 380px);
  height: auto;
  transform: rotate(-3deg);
  transform-origin: left bottom;
  opacity: 0.9;
  filter: drop-shadow(0 3px 4px rgba(91, 74, 48, 0.25));
}
.rentree-hero__chalk-br {
  right: 0;
  bottom: 0;
  width: clamp(120px, 17vw, 210px);
  opacity: 0.9;
}

@keyframes rentree-hero-in {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: none; }
}
@keyframes rentree-hero-sway {
  0%, 100% { transform: rotate(-2.5deg); }
  50% { transform: rotate(2.5deg); }
}
@keyframes rentree-hero-leaf {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(5deg); }
}
@keyframes rentree-hero-twinkle {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.75; }
}
@media (max-width: 640px) {
  .rentree-hero__chalk-br { display: none; }
  .rentree-hero__ruler { width: 170px; }
}
@media (prefers-reduced-motion: reduce) {
  .rentree-hero__sheet, .rentree-hero__apple-corner, .rentree-hero__apple, .rentree-hero__leaf, .rentree-hero__star { animation: none; }
}
</style>
