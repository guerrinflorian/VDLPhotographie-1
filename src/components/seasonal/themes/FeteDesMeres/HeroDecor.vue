<template>
  <!-- Bouquets au trait (pivoines, tulipes, fleurettes) et petits cœurs qui flottent, dans les coins du hero -->
  <div class="fdm-hero" aria-hidden="true">
    <svg
      v-for="c in corners"
      :key="c.key"
      :class="['fdm-hero__corner', `fdm-hero__corner--${c.pos}`, `fdm-hero__corner--${c.side}`]"
      :viewBox="c.pos === 'top' ? '0 0 360 290' : '0 0 280 130'"
      aria-hidden="true"
    >
      <defs>
        <!-- pivoines : 5 rangs de pétales festonnés -->
        <g v-for="(layers, v) in peonies" :id="`fdm-hero-${c.key}-peony${v}`" :key="v">
          <path
            v-for="(l, i) in layers"
            :key="i"
            :d="l.d"
            :fill="l.fill"
            :stroke="v ? '#C97867' : '#D98A7A'"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <path :d="core" fill="none" stroke="#B9604F" stroke-width="0.9" stroke-linecap="round" />
        </g>
        <!-- fleurette à 5 pétales -->
        <g :id="`fdm-hero-${c.key}-fleur`">
          <path
            v-for="k in 5"
            :key="k"
            :d="roundPetal"
            :transform="`rotate(${(k - 1) * 72})`"
            fill="#FDF1EC"
            stroke="#D98A7A"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <circle r="2.6" fill="#F6C9B5" stroke="#D98A7A" stroke-width="0.7" />
        </g>
      </defs>

      <g class="fdm-hero__sway">
        <!-- feuillages -->
        <g v-for="(sp, si) in c.sprigs" :key="'sp' + si">
          <path :d="sp.stem" fill="none" stroke="#8FA68A" stroke-width="1.6" stroke-linecap="round" />
          <g v-for="(l, li) in sp.leaves" :key="li" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
            <path :d="leaf" :fill="l.c" fill-opacity="0.9" />
            <path d="M1.5 0 L15 0" stroke="#fff" stroke-opacity="0.45" stroke-width="0.6" />
          </g>
        </g>

        <!-- tulipes -->
        <g v-for="(t, ti) in c.tulips" :key="'tu' + ti">
          <path :d="t.stem" fill="none" stroke="#8FA68A" stroke-width="1.5" stroke-linecap="round" />
          <g :transform="`translate(${t.x} ${t.y}) rotate(${t.r}) scale(${t.s})`">
            <path :d="tulip.left" fill="#F6C9B5" stroke="#D98A7A" stroke-width="0.9" stroke-linejoin="round" />
            <path :d="tulip.right" fill="#F6C9B5" stroke="#D98A7A" stroke-width="0.9" stroke-linejoin="round" />
            <path :d="tulip.center" :fill="t.c" stroke="#D98A7A" stroke-width="0.9" stroke-linejoin="round" />
            <path :d="tulip.crease" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.8" stroke-linecap="round" />
          </g>
        </g>

        <!-- pivoines -->
        <use
          v-for="(p, pi) in c.peonies"
          :key="'p' + pi"
          :href="`#fdm-hero-${c.key}-peony${p.v}`"
          :transform="`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`"
        />

        <!-- fleurettes -->
        <use
          v-for="(f, fi) in c.fleurs"
          :key="'f' + fi"
          :href="`#fdm-hero-${c.key}-fleur`"
          :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s * 1.4})`"
        />
      </g>

      <!-- petits cœurs qui flottent -->
      <g v-for="(h, hi) in c.hearts" :key="'h' + hi" :transform="`translate(${h.x} ${h.y}) rotate(${h.r}) scale(${h.s})`">
        <g class="fdm-hero__heart" :style="{ animationDelay: h.delay + 's' }">
          <path :d="heart" fill="#F6C9B5" fill-opacity="0.55" stroke="#D98A7A" stroke-width="1.1" stroke-linejoin="round" />
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
import { peonyLayers, PEONY_CORE, makeSprig, tulipStem, HEART, LEAF, ROUND_PETAL, TULIP } from './flora'

const CORNER = [-10, -10]

// Coin du haut : bouquet qui part de l'angle de la page
function top(side, o) {
  return {
    key: `${side}-top`,
    side,
    pos: 'top',
    sprigs: o.sprigs.map((s, i) => makeSprig({ ...s, seed: 5 + i * 4 + (side === 'left' ? 0 : 20) })),
    tulips: o.tulips.map(t => ({ ...t, stem: tulipStem(t.x, t.y, t.r, CORNER, t.pull || 70) })),
    peonies: o.peonies,
    fleurs: o.fleurs,
    hearts: o.hearts,
  }
}
// Coin du bas : petite touffe fleurie le long du bord
function bottom(side, o) {
  return {
    key: `${side}-bottom`,
    side,
    pos: 'bottom',
    sprigs: o.sprigs.map((s, i) => makeSprig({ ...s, seed: 41 + i * 3 + (side === 'left' ? 0 : 10) })),
    tulips: [],
    peonies: o.peonies,
    fleurs: o.fleurs,
    hearts: o.hearts,
  }
}

export default {
  name: 'FeteDesMeresHeroDecor',
  data: () => ({
    peonies: [peonyLayers(7, 0), peonyLayers(19, 1)],
    core: PEONY_CORE,
    heart: HEART,
    leaf: LEAF,
    roundPetal: ROUND_PETAL,
    tulip: TULIP,
    corners: [
      top('left', {
        sprigs: [
          { p0: [-10, -8], p1: [150, 8], p2: [305, 84], count: 7 },
          { p0: [-8, -8], p1: [30, 125], p2: [104, 258], count: 7 },
          { p0: [-10, -10], p1: [125, 92], p2: [232, 196], count: 6, size: 0.9 },
        ],
        tulips: [
          { x: 228, y: 92, r: 118, s: 1.5, c: '#F2B09D' },
          { x: 98, y: 214, r: 165, s: 1.3, c: '#F7C6B6', pull: 80 },
        ],
        peonies: [
          { x: 56, y: 50, s: 1.65, v: 0, r: 10 },
          { x: 160, y: 34, s: 1.05, v: 1, r: 40 },
          { x: 38, y: 166, s: 1.1, v: 1, r: 70 },
          { x: 128, y: 126, s: 0.72, v: 0, r: 5 },
        ],
        fleurs: [
          { x: 264, y: 42, s: 0.85, r: 12 },
          { x: 196, y: 156, s: 0.7, r: 30 },
          { x: 30, y: 258, s: 0.8, r: 0 },
        ],
        hearts: [
          { x: 302, y: 108, s: 0.9, r: 14, delay: 0 },
          { x: 238, y: 202, s: 0.7, r: -10, delay: 1.2 },
          { x: 150, y: 214, s: 0.55, r: 8, delay: 2.1 },
        ],
      }),
      top('right', {
        sprigs: [
          { p0: [-10, -8], p1: [130, 18], p2: [290, 70], count: 6 },
          { p0: [-8, -8], p1: [48, 110], p2: [86, 232], count: 6 },
        ],
        tulips: [
          { x: 212, y: 80, r: 106, s: 1.4, c: '#F7C6B6' },
          { x: 92, y: 198, r: 160, s: 1.25, c: '#F2B09D', pull: 75 },
        ],
        peonies: [
          { x: 58, y: 46, s: 1.5, v: 1, r: 30 },
          { x: 156, y: 56, s: 1, v: 0, r: 10 },
          { x: 34, y: 148, s: 1, v: 0, r: 55 },
        ],
        fleurs: [
          { x: 250, y: 36, s: 0.8, r: 0 },
          { x: 150, y: 150, s: 0.75, r: 20 },
        ],
        hearts: [
          { x: 290, y: 100, s: 0.8, r: -12, delay: 0.6 },
          { x: 214, y: 170, s: 0.65, r: 10, delay: 1.7 },
        ],
      }),
      bottom('left', {
        sprigs: [{ p0: [-6, 128], p1: [100, 104], p2: [250, 82], count: 6, size: 0.85 }],
        peonies: [
          { x: 42, y: 102, s: 0.9, v: 0, r: 20 },
          { x: 118, y: 112, s: 0.58, v: 1, r: 60 },
        ],
        fleurs: [
          { x: 172, y: 98, s: 0.7, r: 15 },
          { x: 224, y: 100, s: 0.55, r: 0 },
        ],
        hearts: [
          { x: 244, y: 52, s: 0.7, r: 12, delay: 0.3 },
          { x: 196, y: 40, s: 0.5, r: -8, delay: 1.5 },
        ],
      }),
      bottom('right', {
        sprigs: [{ p0: [-6, 128], p1: [90, 96], p2: [230, 88], count: 6, size: 0.85 }],
        peonies: [
          { x: 36, y: 104, s: 0.7, v: 1, r: 10 },
          { x: 104, y: 108, s: 0.9, v: 0, r: 45 },
        ],
        fleurs: [
          { x: 168, y: 102, s: 0.65, r: 0 },
          { x: 206, y: 96, s: 0.5, r: 25 },
        ],
        hearts: [
          { x: 150, y: 46, s: 0.6, r: -10, delay: 0.9 },
          { x: 230, y: 56, s: 0.45, r: 10, delay: 2 },
        ],
      }),
    ],
  }),
}
</script>

<style scoped>
.fdm-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.fdm-hero__corner {
  position: absolute;
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 4px 6px rgba(190, 111, 95, 0.14));
  animation: fdm-hero-in 1.2s cubic-bezier(.2, .7, .2, 1) both;
}
.fdm-hero__corner--top { top: 0; width: clamp(160px, 27vw, 380px); }
.fdm-hero__corner--bottom { bottom: 0; width: clamp(130px, 22vw, 290px); animation-delay: 0.25s; }
.fdm-hero__corner--left { left: 0; }
.fdm-hero__corner--right { right: 0; transform: scaleX(-1); }

.fdm-hero__sway {
  transform-origin: 0 0;
  animation: fdm-hero-sway 9s ease-in-out infinite;
}
.fdm-hero__heart {
  animation: fdm-hero-float 5s ease-in-out infinite;
}
@keyframes fdm-hero-sway {
  0%, 100% { transform: rotate(-0.6deg); }
  50% { transform: rotate(0.8deg); }
}
@keyframes fdm-hero-float {
  0%, 100% { transform: translateY(0); opacity: 0.85; }
  50% { transform: translateY(-5px); opacity: 1; }
}
@keyframes fdm-hero-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (max-width: 640px) {
  .fdm-hero__corner--top { width: clamp(130px, 40vw, 210px); }
  .fdm-hero__corner--bottom { width: clamp(100px, 32vw, 160px); }
}
@media (prefers-reduced-motion: reduce) {
  .fdm-hero__corner, .fdm-hero__sway, .fdm-hero__heart { animation: none; }
}
</style>
