<template>
  <!-- Branches de cerisier en fleurs dans les coins du haut, petits brins fleuris dans les coins du bas -->
  <div class="printemps-hero" aria-hidden="true">
    <!-- coins du haut : branches de cerisier -->
    <svg
      v-for="side in sides"
      :key="'t' + side"
      :class="['printemps-hero__branch', `printemps-hero__branch--${side}`]"
      viewBox="0 0 360 280"
      aria-hidden="true"
    >
      <defs>
        <radialGradient :id="`printemps-hero-${side}-heart`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E8879F" />
          <stop offset="100%" stop-color="#F6B9C7" stop-opacity="0" />
        </radialGradient>
        <g v-for="v in [0, 1]" :id="`printemps-hero-${side}-bloom${v}`" :key="v">
          <path
            v-for="k in 5"
            :key="k"
            :d="petal"
            :transform="`rotate(${(k - 1) * 72})`"
            :fill="v ? '#FADCE3' : '#FDEEF1'"
            stroke="#EFA3B5"
            stroke-opacity="0.75"
            stroke-width="0.7"
            stroke-linejoin="round"
          />
          <circle r="6" :fill="`url(#printemps-hero-${side}-heart)`" />
          <g stroke="#C8708A" stroke-width="0.6" stroke-linecap="round">
            <line v-for="(s, i) in stamens" :key="i" :x1="s.x1" :y1="s.y1" :x2="s.x2" :y2="s.y2" />
          </g>
          <circle v-for="(s, i) in stamens" :key="'d' + i" :cx="s.x2" :cy="s.y2" r="0.9" fill="#C8708A" />
        </g>
      </defs>

      <g class="printemps-hero__sway">
        <g v-for="(br, bi) in branches[side]" :key="'b' + bi">
          <path
            v-for="(st, si) in br.stems"
            :key="'s' + si"
            :d="st.d"
            fill="none"
            :stroke="bark"
            :stroke-width="st.w"
            stroke-linecap="round"
          />
          <g v-for="(l, li) in br.leaves" :key="'l' + li" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
            <path :d="leaf" :fill="l.c" fill-opacity="0.92" />
            <path d="M1 0 L8.5 0" stroke="#fff" stroke-opacity="0.4" stroke-width="0.5" />
          </g>
          <g v-for="(b, k) in br.buds" :key="'u' + k" :transform="`translate(${b.x} ${b.y}) rotate(${b.r})`">
            <ellipse cx="0" cy="-2.6" rx="2.1" ry="3.4" fill="#F0B4C2" />
            <path d="M-2.2 -0.4 Q0 2 2.2 -0.4 Q0 -1.6 -2.2 -0.4 Z" fill="#8FAE7E" />
          </g>
          <use
            v-for="(b, k) in br.blossoms"
            :key="'f' + k"
            :href="`#printemps-hero-${side}-bloom${b.v}`"
            :transform="`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`"
          />
        </g>
      </g>
    </svg>

    <!-- coins du bas : brins fleuris -->
    <svg
      v-for="side in sides"
      :key="'g' + side"
      :class="['printemps-hero__ground', `printemps-hero__ground--${side}`]"
      viewBox="0 0 260 130"
      aria-hidden="true"
    >
      <defs>
        <radialGradient :id="`printemps-hero-${side}-gheart`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E8879F" />
          <stop offset="100%" stop-color="#F6B9C7" stop-opacity="0" />
        </radialGradient>
        <g :id="`printemps-hero-${side}-gbloom`">
          <path
            v-for="k in 5"
            :key="k"
            :d="petal"
            :transform="`rotate(${(k - 1) * 72})`"
            fill="#FDEEF1"
            stroke="#EFA3B5"
            stroke-opacity="0.75"
            stroke-width="0.7"
            stroke-linejoin="round"
          />
          <circle r="6" :fill="`url(#printemps-hero-${side}-gheart)`" />
          <circle r="1.6" fill="#C8708A" />
        </g>
        <g :id="`printemps-hero-${side}-gdaisy`">
          <ellipse
            v-for="k in 9"
            :key="k"
            cx="0"
            cy="-7"
            rx="2.6"
            ry="6.4"
            fill="#fff"
            stroke="#E2D8CB"
            stroke-width="0.6"
            :transform="`rotate(${(k - 1) * 40})`"
          />
          <circle r="3.2" fill="#F3D774" />
          <circle cx="-0.8" cy="-0.8" r="1" fill="#fff" fill-opacity="0.5" />
        </g>
      </defs>

      <g class="printemps-hero__sway printemps-hero__sway--slow">
        <!-- brins d'herbe -->
        <g fill="#9BBB88" fill-opacity="0.5">
          <path v-for="(g, i) in grass[side]" :key="'gr' + i" :d="g" />
        </g>
        <g v-for="(sp, si) in sprigs[side]" :key="'sp' + si">
          <path :d="sp.stem" fill="none" stroke="#7E9E6E" stroke-width="1.6" stroke-linecap="round" />
          <g v-for="(l, li) in sp.leaves" :key="'l' + li" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
            <path :d="leaf" :fill="l.c" fill-opacity="0.95" />
          </g>
          <use
            :href="`#printemps-hero-${side}-g${sp.flower.type}`"
            :transform="`translate(${sp.flower.x} ${sp.flower.y}) rotate(${sp.flower.r}) scale(${sp.flower.s})`"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<script>
import { makeBranch, makeSprig, rng, PETAL, LEAF, STAMENS, BARK } from './blossom'

// Brins d'herbe : lames courbes fines posées sur le bord bas
function makeGrass(seed) {
  const rand = rng(seed)
  const out = []
  for (let i = 0; i < 16; i++) {
    const x = 4 + i * 13 + rand() * 8
    const h = 18 + rand() * 30
    const lean = (rand() - 0.5) * 18
    out.push(`M${x.toFixed(1)} 132 Q${(x + lean * 0.3).toFixed(1)} ${(132 - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(132 - h).toFixed(1)} Q${(x + lean * 0.5 + 3).toFixed(1)} ${(132 - h * 0.5).toFixed(1)} ${(x + 3.5).toFixed(1)} 132 Z`)
  }
  return out
}

export default {
  name: 'PrintempsHeroDecor',
  data() {
    const side = (a, b) => ({ left: a, right: b })
    return {
      sides: ['left', 'right'],
      petal: PETAL,
      leaf: LEAF,
      stamens: STAMENS,
      bark: BARK,
      // une branche le long du haut, une plus courte le long du bord (graines différentes à gauche / à droite)
      branches: side(
        [
          makeBranch({
            p0: [-12, 14], p1: [140, 14], p2: [330, 92], seed: 11,
            twigs: [
              { t: 0.2, side: 1, len: 62 },
              { t: 0.4, side: 1, len: 78 },
              { t: 0.55, side: -1, len: 36 },
              { t: 0.72, side: 1, len: 58 },
              { t: 0.9, side: 1, len: 40 },
            ],
            mains: [0.05, 0.3, 0.99],
          }),
          makeBranch({
            p0: [-8, 50], p1: [52, 122], p2: [26, 236], seed: 23, width: 2.6,
            twigs: [
              { t: 0.32, side: -1, len: 54 },
              { t: 0.6, side: -1, len: 48 },
              { t: 0.85, side: -1, len: 34 },
            ],
          }),
        ],
        [
          makeBranch({
            p0: [-12, 10], p1: [120, 24], p2: [310, 80], seed: 41,
            twigs: [
              { t: 0.22, side: 1, len: 70 },
              { t: 0.42, side: 1, len: 56 },
              { t: 0.6, side: -1, len: 34 },
              { t: 0.78, side: 1, len: 64 },
            ],
            mains: [0.08, 0.34, 0.99],
          }),
          makeBranch({
            p0: [-8, 56], p1: [40, 130], p2: [20, 220], seed: 59, width: 2.6,
            twigs: [
              { t: 0.35, side: -1, len: 50 },
              { t: 0.7, side: -1, len: 42 },
            ],
          }),
        ]
      ),
      sprigs: side(
        [
          makeSprig({ x: 24, base: 132, h: 78, lean: 14, seed: 3, flower: 'bloom' }),
          makeSprig({ x: 62, base: 132, h: 52, lean: -8, seed: 5, flower: 'daisy' }),
          makeSprig({ x: 98, base: 132, h: 34, lean: 10, seed: 7, flower: 'bloom' }),
        ],
        [
          makeSprig({ x: 22, base: 132, h: 66, lean: 12, seed: 13, flower: 'daisy' }),
          makeSprig({ x: 58, base: 132, h: 84, lean: -12, seed: 17, flower: 'bloom' }),
          makeSprig({ x: 96, base: 132, h: 40, lean: 8, seed: 19, flower: 'daisy' }),
        ]
      ),
      grass: side(makeGrass(71), makeGrass(83)),
    }
  },
}
</script>

<style scoped>
.printemps-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.printemps-hero__branch {
  position: absolute;
  top: 0;
  width: clamp(150px, 27vw, 380px);
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 4px 6px rgba(140, 107, 91, 0.12));
  animation: printemps-hero-in 1.2s cubic-bezier(.2, .7, .2, 1) both;
}
.printemps-hero__branch--left { left: 0; }
.printemps-hero__branch--right { right: 0; transform: scaleX(-1); }

.printemps-hero__ground {
  position: absolute;
  bottom: 0;
  width: clamp(120px, 20vw, 270px);
  height: auto;
  pointer-events: none;
  opacity: 0.95;
  animation: printemps-hero-in 1.4s cubic-bezier(.2, .7, .2, 1) 0.2s both;
}
.printemps-hero__ground--left { left: 0; }
.printemps-hero__ground--right { right: 0; transform: scaleX(-1); }

/* léger balancement, comme dans la brise */
.printemps-hero__sway {
  transform-origin: 0 0;
  animation: printemps-hero-sway 8s ease-in-out infinite;
}
.printemps-hero__sway--slow {
  transform-origin: 0 130px;
  animation-duration: 10s;
}

@keyframes printemps-hero-sway {
  0%, 100% { transform: rotate(-0.7deg); }
  50% { transform: rotate(0.9deg); }
}
@keyframes printemps-hero-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (max-width: 640px) {
  .printemps-hero__branch { width: clamp(130px, 38vw, 200px); opacity: 0.9; }
  .printemps-hero__ground { width: clamp(90px, 28vw, 140px); }
}
@media (prefers-reduced-motion: reduce) {
  .printemps-hero__branch, .printemps-hero__ground, .printemps-hero__sway { animation: none; }
}
</style>
