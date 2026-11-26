<template>
  <!-- Guirlandes de pains d'épices et de mandarines dans les coins hauts, crosse dorée, mitre et âne dans les coins bas -->
  <div class="nicolas-hero" aria-hidden="true">
    <!-- coins hauts : cordon doré, nœud de ruban, ornements suspendus -->
    <div v-for="side in sides" :key="'t' + side" :class="['nicolas-hero__top', `nicolas-hero__top--${side}`]">
      <svg viewBox="0 0 340 240" class="nicolas-hero__svg">
        <path :d="swag.d" fill="none" stroke="#D4A84A" stroke-width="1.8" stroke-linecap="round" />
        <path :d="swag.d" fill="none" stroke="#FFF3DC" stroke-opacity="0.55" stroke-width="0.8" stroke-dasharray="1.5 6" stroke-linecap="round" />

        <g v-for="(it, i) in hanging[side]" :key="'h' + i" :transform="`translate(${it.x} ${it.y})`">
          <g class="nicolas-hero__sway" :style="{ animationDelay: it.delay + 's', animationDuration: it.dur + 's' }">
            <line x1="0" y1="0" x2="0" :y2="it.len" stroke="#A8322D" stroke-width="1.2" />
            <g :transform="`translate(0 ${it.len - it.o.top * it.s}) scale(${it.s})`">
              <component :is="p.t" v-for="(p, k) in it.o.parts" :key="k" v-bind="p.a" />
            </g>
          </g>
        </g>

        <!-- nœud de ruban dans le coin -->
        <g transform="translate(26 14) scale(1.15) rotate(-8)">
          <component :is="p.t" v-for="(p, k) in bow" :key="'bow' + k" v-bind="p.a" />
        </g>

        <path
          v-for="(s, i) in sparks[side]"
          :key="'s' + i"
          class="nicolas-hero__spark"
          :transform="`translate(${s.x} ${s.y}) scale(${s.s})`"
          :style="{ animationDelay: s.delay + 's' }"
          d="M0 -6 C0.5 -2.4 2.4 -0.5 6 0 C2.4 0.5 0.5 2.4 0 6 C-0.5 2.4 -2.4 0.5 -6 0 C-2.4 -0.5 -0.5 -2.4 0 -6 Z"
          fill="#D4A84A"
        />
      </svg>
    </div>

    <!-- coin bas gauche : crosse dorée, mitre, mandarines, pain d'épices -->
    <div class="nicolas-hero__ground nicolas-hero__ground--left">
      <svg viewBox="0 0 300 170" class="nicolas-hero__svg">
        <ellipse cx="150" cy="162" rx="140" ry="5" fill="#5A1A17" fill-opacity="0.1" />

        <!-- crosse -->
        <g transform="translate(40 164) rotate(7)">
          <path d="M0 0 L0 -120" stroke="#D4A84A" stroke-width="4.6" stroke-linecap="round" fill="none" />
          <path d="M0 -118 C0 -146 34 -150 34 -126 C34 -110 14 -110 14 -124" stroke="#D4A84A" stroke-width="4.6" stroke-linecap="round" fill="none" />
          <path d="M-1.2 -2 L-1.2 -118" stroke="#F2D27A" stroke-width="1.2" stroke-linecap="round" fill="none" />
          <circle cx="14" cy="-124" r="3.6" fill="#D4A84A" />
          <circle cx="0" cy="-86" r="5.4" fill="#D4A84A" />
          <circle cx="0" cy="-34" r="4" fill="#D4A84A" />
          <g transform="translate(0 -100) scale(0.62)">
            <component :is="p.t" v-for="(p, k) in bow" :key="'cb' + k" v-bind="p.a" />
          </g>
        </g>

        <!-- mitre -->
        <g transform="translate(86 108) scale(1.18) rotate(-4 24 46)">
          <component :is="p.t" v-for="(p, k) in mitre" :key="'m' + k" v-bind="p.a" />
        </g>

        <!-- mandarines -->
        <g v-for="(m, i) in mandarins.left" :key="'md' + i" :transform="`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.s})`">
          <component :is="p.t" v-for="(p, k) in mandarin.parts" :key="k" v-bind="p.a" />
        </g>
        <!-- pain d'épices debout -->
        <g transform="translate(222 124) rotate(-10) scale(1.9)">
          <component :is="p.t" v-for="(p, k) in man.parts" :key="'gm' + k" v-bind="p.a" />
        </g>
      </svg>
    </div>

    <!-- coin bas droit : l'âne de saint Nicolas -->
    <div class="nicolas-hero__ground nicolas-hero__ground--right">
      <svg viewBox="0 0 280 160" class="nicolas-hero__svg">
        <ellipse cx="150" cy="152" rx="112" ry="4.5" fill="#5A1A17" fill-opacity="0.1" />
        <!-- âne, regard tourné vers le centre du hero -->
        <g transform="translate(232 150) scale(-1.25 1.25)">
          <!-- queue -->
          <path d="M18 -56 C9 -54 7 -44 10 -32 C13 -40 15 -47 21 -50 Z" fill="#5C4333" />
          <!-- pattes arrière puis avant -->
          <path d="M22 -42 L30 -42 L30 -3 L32 0 L21 0 L23 -3 Z" fill="#4E382A" />
          <path d="M32 -42 L40 -42 L39 -3 L41 0 L30 0 L32 -3 Z" fill="#5C4333" />
          <path d="M76 -42 L84 -42 L85 -3 L87 0 L76 0 L77 -3 Z" fill="#5C4333" />
          <path d="M86 -42 L94 -42 L94 -3 L96 0 L85 0 L87 -3 Z" fill="#4E382A" />
          <!-- corps -->
          <path d="M18 -52 C18 -62 30 -66 48 -66 L78 -66 C90 -66 97 -60 97 -50 C97 -40 91 -34 80 -34 L30 -34 C22 -34 18 -42 18 -52 Z" fill="#6B4C39" />
          <path d="M26 -40 C44 -36 74 -36 92 -42 C90 -35 84 -32 78 -32 L30 -32 C26 -32 24 -36 26 -40 Z" fill="#E8D9C0" fill-opacity="0.7" />
          <!-- cou et tête -->
          <path d="M78 -64 C87 -78 91 -88 97 -93 L113 -86 C109 -80 103 -72 99 -56 Z" fill="#6B4C39" />
          <path d="M95 -95 C100 -99 113 -97 119 -86 C122 -80 119 -75 113 -76 L102 -79 C98 -81 93 -88 95 -95 Z" fill="#6B4C39" />
          <path d="M108 -80 C114 -81 119 -80 119 -84 C121 -79 118 -75 113 -76 Z" fill="#E8D9C0" fill-opacity="0.8" />
          <circle cx="105" cy="-89" r="1.3" fill="#2B1D1A" />
          <!-- oreilles -->
          <path d="M97 -94 C94 -108 97 -117 100.5 -117 C104 -113 104 -102 104 -94 Z" fill="#5C4333" />
          <path d="M104 -93 C106 -107 110 -113 113.5 -111 C113.5 -105 110 -97 108 -91 Z" fill="#4E382A" />
          <path d="M99 -96 C98 -105 99 -111 100.5 -112 C101.8 -108 102 -102 102 -96 Z" fill="#E8B9A8" fill-opacity="0.6" />
          <!-- crinière -->
          <path d="M80 -66 C84 -78 88 -86 94 -92 L97 -88 C92 -82 88 -74 86 -64 Z" fill="#3E2C21" />
          <!-- couverture rouge à franges dorées -->
          <path d="M42 -67 L74 -67 L72 -46 L44 -46 Z" fill="#A8322D" />
          <path d="M44 -46 L72 -46" stroke="#D4A84A" stroke-width="2" />
          <path d="M42 -67 L74 -67" stroke="#D4A84A" stroke-width="1.4" />
          <path d="M52 -58 L58 -52 L64 -58 L58 -64 Z" fill="#D4A84A" />
          <!-- paniers garnis -->
          <path d="M28 -52 L46 -52 L44 -33 C43 -29 31 -29 30 -33 Z" fill="#B78A55" />
          <path d="M30 -46 L44 -46 M30.5 -40 L43.5 -40" stroke="#8A6234" stroke-width="0.8" fill="none" />
          <ellipse cx="34" cy="-53" rx="4.2" ry="3.6" fill="#E8862A" />
        </g>

        <!-- mandarines et étoiles -->
        <g v-for="(m, i) in mandarins.right" :key="'md' + i" :transform="`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.s})`">
          <component :is="p.t" v-for="(p, k) in mandarin.parts" :key="k" v-bind="p.a" />
        </g>
        <g transform="translate(26 118) rotate(14) scale(1.7)">
          <component :is="p.t" v-for="(p, k) in star.parts" :key="'st' + k" v-bind="p.a" />
        </g>
      </svg>
    </div>
  </div>
</template>

<script>
import { ORNAMENTS, BOW, MITRE, rng, quad } from './shapes'

const P0 = [-12, 6]
const P1 = [150, 54]
const P2 = [320, 8]

/** Ornements suspendus au cordon : positions calculées sur la courbe, longueurs de fil variées. */
function makeHanging(kinds, seed) {
  const rand = rng(seed)
  const ts = [0.2, 0.36, 0.52, 0.68, 0.84]
  return kinds.map((kind, i) => {
    const { x, y } = quad(P0, P1, P2, ts[i])
    return {
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      o: ORNAMENTS[kind],
      s: 1.5 + rand() * 0.35,
      len: Math.round(14 + rand() * 30),
      delay: Math.round(rand() * 30) / 10,
      dur: 3.6 + rand() * 1.8,
    }
  })
}

export default {
  name: 'SaintNicolasHeroDecor',
  data() {
    return {
      sides: ['left', 'right'],
      swag: { d: `M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}` },
      hanging: {
        left: makeHanging(['star', 'man', 'mandarin', 'heart', 'star'], 17),
        right: makeHanging(['mandarin', 'heart', 'star', 'man', 'mandarin'], 29),
      },
      sparks: {
        left: [{ x: 250, y: 96, s: 1.1, delay: 0 }, { x: 40, y: 82, s: 0.8, delay: 1.3 }, { x: 150, y: 120, s: 0.7, delay: 2 }],
        right: [{ x: 230, y: 104, s: 1, delay: 0.6 }, { x: 60, y: 90, s: 0.75, delay: 1.7 }],
      },
      bow: BOW,
      mitre: MITRE,
      mandarin: ORNAMENTS.mandarin,
      man: ORNAMENTS.man,
      star: ORNAMENTS.star,
      mandarins: {
        left: [{ x: 168, y: 142, r: 0, s: 2.1 }, { x: 196, y: 150, r: 20, s: 1.7 }, { x: 182, y: 126, r: -15, s: 1.6 }],
        right: [{ x: 38, y: 142, r: 0, s: 2 }, { x: 62, y: 146, r: 15, s: 1.5 }],
      },
    }
  },
}
</script>

<style scoped>
.nicolas-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.nicolas-hero__top,
.nicolas-hero__ground {
  position: absolute;
}
.nicolas-hero__top { top: 0; width: clamp(170px, 26vw, 340px); }
.nicolas-hero__top--left { left: 0; }
/* le coin droit est le miroir du gauche (ornements différents) */
.nicolas-hero__top--right { right: 0; transform: scaleX(-1); }
.nicolas-hero__ground { bottom: 0; }
.nicolas-hero__ground--left { left: 0; width: clamp(130px, 21vw, 290px); }
.nicolas-hero__ground--right { right: 0; width: clamp(130px, 21vw, 270px); }

.nicolas-hero__svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 5px 6px rgba(90, 26, 23, 0.16));
}
.nicolas-hero__top .nicolas-hero__svg { animation: nicolas-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) both; }
.nicolas-hero__ground .nicolas-hero__svg { animation: nicolas-hero-up 1.1s cubic-bezier(.2, .7, .2, 1) 0.2s both; }

.nicolas-hero__sway { animation: nicolas-hero-sway 4.2s ease-in-out infinite; }
.nicolas-hero__spark {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: nicolas-hero-spark 3.2s ease-in-out infinite;
}

@keyframes nicolas-hero-in {
  from { opacity: 0; transform: translateY(-26px); }
  to { opacity: 1; transform: none; }
}
@keyframes nicolas-hero-up {
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: none; }
}
@keyframes nicolas-hero-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@keyframes nicolas-hero-spark {
  0%, 100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
  50% { opacity: 0.9; transform: scale(1) rotate(45deg); }
}
@media (max-width: 640px) {
  .nicolas-hero__top { width: clamp(140px, 42vw, 210px); }
  .nicolas-hero__ground--left { width: clamp(110px, 36vw, 170px); }
  .nicolas-hero__ground--right { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nicolas-hero__svg, .nicolas-hero__sway, .nicolas-hero__spark { animation: none; }
  .nicolas-hero__spark { opacity: 0.7; }
}
</style>
