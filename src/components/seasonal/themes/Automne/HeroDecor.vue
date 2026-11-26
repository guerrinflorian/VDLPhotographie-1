<template>
  <!-- Branches d'automne dans les coins hauts du hero, feuilles tombées, champignons et glands dans les coins bas -->
  <div class="automne-hero" aria-hidden="true">
    <!-- coins hauts : branches chargées de feuilles -->
    <div v-for="side in sides" :key="'t' + side" :class="['automne-hero__top', `automne-hero__top--${side}`]">
      <svg viewBox="0 0 340 260" class="automne-hero__svg">
        <defs>
          <linearGradient :id="`automne-hero-${side}-cap`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6B3A22" />
            <stop offset="100%" stop-color="#4A2618" />
          </linearGradient>
        </defs>

        <!-- glands suspendus -->
        <g v-for="(a, i) in acorns[side]" :key="'a' + i" :transform="`translate(${a.x} ${a.y})`">
          <g class="automne-hero__sway" :style="{ animationDelay: a.delay + 's', animationDuration: a.dur + 's' }">
            <line x1="0" y1="0" :x2="0" :y2="a.len" stroke="#6B4A2E" stroke-width="1.2" />
            <g :transform="`translate(0 ${a.len}) scale(${a.s})`">
              <path d="M-5 0.5 C-5 8 -1.5 12 0 13.5 C1.5 12 5 8 5 0.5 Z" fill="#C98A3E" />
              <path d="M-2.6 3 C-2.8 6 -1.6 9 -0.6 11" fill="none" stroke="#fff" stroke-opacity="0.3" stroke-width="1" stroke-linecap="round" />
              <path d="M-6.4 1 C-6.4 -5.5 6.4 -5.5 6.4 1 C3 2.4 -3 2.4 -6.4 1 Z" :fill="`url(#automne-hero-${side}-cap)`" />
              <path d="M-4.6 -1.6 L-2.4 0.6 M-1.2 -3 L0.4 1 M2.2 -2.6 L3.4 0.4" stroke="#fff" stroke-opacity="0.18" stroke-width="0.8" stroke-linecap="round" />
              <line x1="0" y1="-4" x2="0" y2="-6.5" stroke="#4A2618" stroke-width="1.4" stroke-linecap="round" />
            </g>
          </g>
        </g>

        <!-- branches et rameaux -->
        <g v-for="(br, bi) in branches[side]" :key="'b' + bi" fill="none" stroke="#5B4030" stroke-linecap="round">
          <path :d="br.stem" :stroke-width="br.w" />
          <line v-for="(t, ti) in br.twigs" :key="ti" :x1="t.x1" :y1="t.y1" :x2="t.x2" :y2="t.y2" stroke-width="1.5" />
        </g>

        <!-- feuilles -->
        <g v-for="(br, bi) in branches[side]" :key="'lb' + bi">
          <g v-for="(l, li) in br.leaves" :key="li" :transform="`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`">
            <g class="automne-hero__leaf" :style="{ animationDelay: l.delay + 's', animationDuration: l.dur + 's' }">
              <g :transform="`translate(0 -${l.k.off})`">
                <path :d="l.k.d" :fill="l.c" stroke="#4A2618" stroke-opacity="0.22" stroke-width="0.5" stroke-linejoin="round" />
                <path :d="l.k.vein" fill="none" stroke="#4A2618" stroke-opacity="0.3" stroke-width="0.6" stroke-linecap="round" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>

    <!-- coins bas : tapis de feuilles, champignons, glands -->
    <div v-for="side in sides" :key="'g' + side" :class="['automne-hero__ground', `automne-hero__ground--${side}`]">
      <svg viewBox="0 0 300 150" class="automne-hero__svg">
        <!-- champignons -->
        <g v-for="(m, i) in mushrooms[side]" :key="'m' + i" :transform="`translate(${m.x} ${m.y}) rotate(${m.tilt}) scale(${m.s})`">
          <path d="M-5 0 C-5 6 -6 12 -7.5 18 C-3 19.5 3 19.5 7.5 18 C6 12 5 6 5 0 Z" fill="#EFE2CC" />
          <path d="M-18 0 C-18 -16 -8 -24 0 -24 C8 -24 18 -16 18 0 C10 3.5 -10 3.5 -18 0 Z" :fill="m.c" />
          <path d="M-14 -6 C-12 -14 -6 -19 -1 -21" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="-7" cy="-11" r="2.2" fill="#F6EBD9" fill-opacity="0.92" />
          <circle cx="4" cy="-16" r="1.8" fill="#F6EBD9" fill-opacity="0.92" />
          <circle cx="9" cy="-8" r="2.4" fill="#F6EBD9" fill-opacity="0.92" />
          <circle cx="-1" cy="-5" r="1.5" fill="#F6EBD9" fill-opacity="0.92" />
          <path d="M-16 0.8 C-8 4 8 4 16 0.8" fill="none" stroke="#4A2618" stroke-opacity="0.25" stroke-width="0.8" />
        </g>

        <!-- feuilles tombées (devant les pieds des champignons) -->
        <g v-for="(l, i) in fallen[side]" :key="'f' + i" :transform="`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`">
          <g :transform="`translate(0 -${l.k.off})`">
            <path :d="l.k.d" :fill="l.c" stroke="#4A2618" stroke-opacity="0.2" stroke-width="0.5" stroke-linejoin="round" />
            <path :d="l.k.vein" fill="none" stroke="#4A2618" stroke-opacity="0.28" stroke-width="0.6" stroke-linecap="round" />
          </g>
        </g>

        <!-- glands tombés -->
        <g v-for="(a, i) in groundAcorns[side]" :key="'ga' + i" :transform="`translate(${a.x} ${a.y}) rotate(${a.rot}) scale(${a.s})`">
          <path d="M-5 0.5 C-5 8 -1.5 12 0 13.5 C1.5 12 5 8 5 0.5 Z" fill="#C98A3E" />
          <path d="M-6.4 1 C-6.4 -5.5 6.4 -5.5 6.4 1 C3 2.4 -3 2.4 -6.4 1 Z" fill="#6B3A22" />
          <line x1="0" y1="-4" x2="0" y2="-6.5" stroke="#4A2618" stroke-width="1.4" stroke-linecap="round" />
        </g>
      </svg>
    </div>
  </div>
</template>

<script>
import { LEAF_KINDS, LEAF_COLORS, LEAF_KIND_LIST, rng, makeBranch } from './shapes'

const KINDS = LEAF_KIND_LIST

/** Feuilles étalées sur le sol (rotation libre, partiellement coupées par le bord). */
function makeFallen(seed, spots) {
  const rand = rng(seed)
  return spots.map(([x, y, s]) => ({
    x, y,
    k: LEAF_KINDS[KINDS[Math.floor(rand() * KINDS.length)]],
    c: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)],
    rot: Math.round(rand() * 360),
    s,
  }))
}

export default {
  name: 'AutomneHeroDecor',
  data() {
    return {
      sides: ['left', 'right'],
      branches: {
        left: [
          makeBranch({ p0: [-10, 22], p1: [120, 44], p2: [292, 28], seed: 11, n: 9, scale: 1.25 }),
          makeBranch({ p0: [-10, 84], p1: [60, 84], p2: [150, 134], seed: 23, n: 6, scale: 1.1, w: 2.2, twigAt: [0.55] }),
        ],
        right: [
          makeBranch({ p0: [-10, 14], p1: [110, 56], p2: [262, 70], seed: 41, n: 8, scale: 1.2 }),
          makeBranch({ p0: [64, -10], p1: [100, 34], p2: [196, 40], seed: 59, n: 5, scale: 1, w: 2, twigAt: [0.6] }),
        ],
      },
      acorns: {
        left: [
          { x: 108, y: 44, len: 26, s: 1.1, delay: 0, dur: 4.4 },
          { x: 222, y: 36, len: 40, s: 0.95, delay: 1.2, dur: 3.9 },
        ],
        right: [
          { x: 150, y: 56, len: 30, s: 1.05, delay: 0.6, dur: 4.1 },
        ],
      },
      fallen: {
        left: makeFallen(5, [[30, 138, 1.5], [70, 146, 1.2], [112, 142, 1.3], [14, 112, 1.0], [152, 148, 1.0], [92, 151, 1.1], [44, 152, 1.3]]),
        right: makeFallen(9, [[28, 140, 1.4], [76, 148, 1.2], [116, 150, 1.0], [14, 118, 1.1], [150, 146, 1.3], [52, 153, 1.2]]),
      },
      mushrooms: {
        left: [
          { x: 52, y: 121, s: 1.25, tilt: -5, c: '#8E2F2A' },
          { x: 88, y: 131, s: 0.8, tilt: 6, c: '#B8642E' },
        ],
        right: [
          { x: 58, y: 123, s: 1.1, tilt: 4, c: '#B8642E' },
          { x: 94, y: 133, s: 0.7, tilt: -7, c: '#8E2F2A' },
        ],
      },
      groundAcorns: {
        left: [{ x: 132, y: 140, rot: 70, s: 1 }, { x: 148, y: 146, rot: 100, s: 0.85 }],
        right: [{ x: 128, y: 144, rot: -80, s: 1 }],
      },
    }
  },
}
</script>

<style scoped>
.automne-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.automne-hero__top,
.automne-hero__ground {
  position: absolute;
}
.automne-hero__top { top: 0; width: clamp(160px, 25vw, 340px); }
.automne-hero__ground { bottom: 0; width: clamp(120px, 19vw, 260px); }
.automne-hero__top--left,
.automne-hero__ground--left { left: 0; }
/* le coin droit est le miroir du gauche (contenu différent) */
.automne-hero__top--right,
.automne-hero__ground--right { right: 0; transform: scaleX(-1); }

.automne-hero__svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 6px 8px rgba(74, 38, 24, 0.16));
}
.automne-hero__top .automne-hero__svg { animation: automne-hero-in 1.2s cubic-bezier(.2, .7, .2, 1) both; }
.automne-hero__ground .automne-hero__svg { animation: automne-hero-up 1.2s cubic-bezier(.2, .7, .2, 1) 0.2s both; }

.automne-hero__leaf { animation: automne-hero-leaf 5s ease-in-out infinite; }
.automne-hero__sway { animation: automne-hero-sway 4.2s ease-in-out infinite; }

@keyframes automne-hero-in {
  from { opacity: 0; transform: translateY(-26px); }
  to { opacity: 1; transform: none; }
}
@keyframes automne-hero-up {
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: none; }
}
@keyframes automne-hero-leaf {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes automne-hero-sway {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(4deg); }
}
@media (max-width: 640px) {
  .automne-hero__top { width: clamp(130px, 38vw, 200px); }
  .automne-hero__ground { width: clamp(100px, 30vw, 150px); }
  .automne-hero__ground--right { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .automne-hero__svg, .automne-hero__leaf, .automne-hero__sway { animation: none; }
}
</style>
