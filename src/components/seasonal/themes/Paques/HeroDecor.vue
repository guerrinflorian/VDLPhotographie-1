<template>
  <!-- Rameau de forsythia et œufs suspendus dans les coins du haut, lapin, œufs et fleurs dans l'herbe en bas -->
  <div class="paques-hero" aria-hidden="true">
    <!-- coins du haut : rameau + œufs suspendus -->
    <svg
      v-for="side in sides"
      :key="'t' + side"
      :class="['paques-hero__top', `paques-hero__top--${side}`]"
      viewBox="0 0 340 270"
      aria-hidden="true"
    >
      <defs>
        <clipPath :id="`paques-hero-${side}-b-clip`"><path :d="egg" /></clipPath>
        <linearGradient v-for="e in eggs" :id="`paques-hero-${side}-b-g${e.id}`" :key="e.id" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" :stop-color="e.light" />
          <stop offset="1" :stop-color="e.base" />
        </linearGradient>
        <g v-for="e in eggs" :id="`paques-hero-${side}-b-egg-${e.id}`" :key="'e' + e.id">
          <path :d="egg" :fill="`url(#paques-hero-${side}-b-g${e.id})`" />
          <g :clip-path="`url(#paques-hero-${side}-b-clip)`" fill="none" :stroke="e.ink" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.9">
            <g v-if="e.pattern === 'dots'" :fill="e.ink" stroke="none">
              <circle v-for="(p, i) in patterns.dots" :key="i" :cx="p.x" :cy="p.y" r="1.5" />
            </g>
            <g v-else-if="e.pattern === 'flowers'" :fill="e.ink" stroke="none">
              <g v-for="(p, i) in patterns.flowers" :key="i" :transform="`translate(${p.x} ${p.y})`">
                <circle v-for="(o, k) in petalDots" :key="k" :cx="o.x" :cy="o.y" r="1.9" />
                <circle r="1.1" fill="#F3D774" />
              </g>
            </g>
            <path v-else v-for="(d, i) in patterns[e.pattern]" :key="i" :d="d" />
          </g>
          <ellipse cx="-8" cy="-8" rx="3.6" ry="9" fill="#fff" fill-opacity="0.3" transform="rotate(20 -8 -8)" />
          <path :d="egg" fill="none" :stroke="e.base" stroke-width="0.8" stroke-opacity="0.8" />
        </g>
        <g :id="`paques-hero-${side}-b-fors`">
          <path
            v-for="k in 4"
            :key="k"
            :d="forsythia"
            :transform="`rotate(${(k - 1) * 90})`"
            fill="#F3D774"
            stroke="#E3B94B"
            stroke-width="0.6"
            stroke-linejoin="round"
          />
          <circle r="1.5" fill="#E8A93A" />
        </g>
      </defs>

      <!-- rameau -->
      <path :d="twigs[side].main" fill="none" stroke="#8C6B5B" stroke-width="3" stroke-linecap="round" />
      <path v-for="(s, i) in twigs[side].sub" :key="'s' + i" :d="s" fill="none" stroke="#8C6B5B" stroke-width="1.4" stroke-linecap="round" />
      <g v-for="(l, i) in twigs[side].leaves" :key="'l' + i" :transform="`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`">
        <path :d="leaf" :fill="l.c" fill-opacity="0.92" />
      </g>
      <use
        v-for="(f, i) in twigs[side].flowers"
        :key="'f' + i"
        :href="`#paques-hero-${side}-b-fors`"
        :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`"
      />

      <!-- œufs suspendus -->
      <g
        v-for="(h, i) in hanging[side]"
        :key="'h' + i"
        class="paques-hero__egg"
        :style="{ transformOrigin: `${h.x}px ${h.y}px`, animationDelay: h.delay + 's', animationDuration: h.dur + 's' }"
      >
        <line :x1="h.x" :y1="h.y" :x2="h.x" :y2="h.y + h.len" stroke="#C2A191" stroke-width="1" />
        <circle :cx="h.x" :cy="h.y" r="2" fill="#C2A191" />
        <use :href="`#paques-hero-${side}-b-egg-${h.egg}`" :transform="`translate(${h.x} ${h.y + h.len + 26 * h.s}) rotate(${h.r}) scale(${h.s})`" />
      </g>
    </svg>

    <!-- coins du bas : herbe, fleurs, œufs et petit lapin -->
    <svg
      v-for="side in sides"
      :key="'g' + side"
      :class="['paques-hero__ground', `paques-hero__ground--${side}`]"
      viewBox="0 0 300 170"
      aria-hidden="true"
    >
      <defs>
        <clipPath :id="`paques-hero-${side}-g-clip`"><path :d="egg" /></clipPath>
        <linearGradient v-for="e in eggs" :id="`paques-hero-${side}-g-g${e.id}`" :key="e.id" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" :stop-color="e.light" />
          <stop offset="1" :stop-color="e.base" />
        </linearGradient>
        <g v-for="e in eggs" :id="`paques-hero-${side}-g-egg-${e.id}`" :key="'e' + e.id">
          <path :d="egg" :fill="`url(#paques-hero-${side}-g-g${e.id})`" />
          <g :clip-path="`url(#paques-hero-${side}-g-clip)`" fill="none" :stroke="e.ink" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.9">
            <g v-if="e.pattern === 'dots'" :fill="e.ink" stroke="none">
              <circle v-for="(p, i) in patterns.dots" :key="i" :cx="p.x" :cy="p.y" r="1.5" />
            </g>
            <g v-else-if="e.pattern === 'flowers'" :fill="e.ink" stroke="none">
              <g v-for="(p, i) in patterns.flowers" :key="i" :transform="`translate(${p.x} ${p.y})`">
                <circle v-for="(o, k) in petalDots" :key="k" :cx="o.x" :cy="o.y" r="1.9" />
                <circle r="1.1" fill="#F3D774" />
              </g>
            </g>
            <path v-else v-for="(d, i) in patterns[e.pattern]" :key="i" :d="d" />
          </g>
          <ellipse cx="-8" cy="-8" rx="3.6" ry="9" fill="#fff" fill-opacity="0.3" transform="rotate(20 -8 -8)" />
          <path :d="egg" fill="none" :stroke="e.base" stroke-width="0.8" stroke-opacity="0.8" />
        </g>
        <g :id="`paques-hero-${side}-g-daisy`">
          <ellipse v-for="k in 9" :key="k" cx="0" cy="-7" rx="2.6" ry="6.4" fill="#fff" stroke="#E2D8CB" stroke-width="0.6" :transform="`rotate(${(k - 1) * 40})`" />
          <circle r="3.2" fill="#F3D774" />
        </g>
        <g :id="`paques-hero-${side}-g-primula`">
          <path v-for="k in 5" :key="k" :d="roundPetal" :transform="`rotate(${(k - 1) * 72})`" fill="#CDBBE0" stroke="#B39BC8" stroke-width="0.6" />
          <circle r="2.2" fill="#F3D774" />
        </g>
        <g :id="`paques-hero-${side}-g-bunny`">
          <g fill="#BBA8D0">
            <ellipse cx="50" cy="23" rx="5.2" ry="18" transform="rotate(22 50 23)" />
            <ellipse cx="40" cy="21" rx="5.6" ry="19.5" transform="rotate(9 40 21)" />
            <ellipse cx="32" cy="50" rx="15" ry="12.5" />
            <ellipse cx="20.5" cy="54" rx="8.5" ry="6.5" />
            <ellipse cx="40" cy="70" rx="14" ry="19" />
            <ellipse cx="52" cy="82" rx="27" ry="23" />
            <ellipse cx="62" cy="88" rx="25" ry="21" />
            <ellipse cx="32" cy="98" rx="6" ry="11" />
            <ellipse cx="54" cy="105" rx="21" ry="5.6" />
          </g>
          <g fill="#F4C6CF" fill-opacity="0.9">
            <ellipse cx="40.6" cy="22" rx="2.4" ry="14" transform="rotate(9 40 21)" />
            <ellipse cx="50.6" cy="24" rx="2.1" ry="12.5" transform="rotate(22 50 23)" />
          </g>
          <path d="M50 68 Q78 66 83 92" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="1.2" stroke-linecap="round" />
          <circle cx="88" cy="91" r="7.2" fill="#fff" stroke="#CDBBE0" stroke-width="0.8" />
          <circle cx="26" cy="47" r="1.7" fill="#3D3550" />
          <circle cx="13.6" cy="52" r="1.3" fill="#E8A0B0" />
        </g>
      </defs>

      <g class="paques-hero__grass" fill="#A8D5BA" fill-opacity="0.55">
        <path v-for="(g, i) in grass[side]" :key="'gr' + i" :d="g" />
      </g>

      <ellipse v-for="(e, i) in ground[side].eggs" :key="'sh' + i" :cx="e.x" :cy="e.y + 28 * e.s" :rx="22 * e.s" :ry="3.4 * e.s" fill="#937AAB" fill-opacity="0.12" />

      <!-- lapin (à gauche, tourné vers le centre de la page) -->
      <g v-if="ground[side].bunny" :transform="`translate(${ground[side].bunny.x} ${ground[side].bunny.y}) scale(${-ground[side].bunny.s} ${ground[side].bunny.s})`">
        <use :href="`#paques-hero-${side}-g-bunny`" />
      </g>

      <!-- fleurs sur tige -->
      <g v-for="(f, i) in ground[side].flowers" :key="'fl' + i">
        <path :d="f.stem" fill="none" stroke="#8DBF9F" stroke-width="1.5" stroke-linecap="round" />
        <g :transform="`translate(${f.leafX} ${f.leafY}) rotate(${f.leafR})`"><path :d="leaf" fill="#A8D5BA" fill-opacity="0.95" /></g>
        <use :href="`#paques-hero-${side}-g-${f.type}`" :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`" />
      </g>

      <use
        v-for="(e, i) in ground[side].eggs"
        :key="'ge' + i"
        :href="`#paques-hero-${side}-g-egg-${e.egg}`"
        :transform="`translate(${e.x} ${e.y}) rotate(${e.r}) scale(${e.s})`"
      />
    </svg>
  </div>
</template>

<script>
import { rng, EGG, EGGS, PATTERNS, FORSYTHIA, ROUND_PETAL, LEAF, blade } from './eggs'

const r1 = n => Math.round(n * 10) / 10
const quad = (a, b, c, t) => {
  const m = 1 - t
  return [m * m * a[0] + 2 * m * t * b[0] + t * t * c[0], m * m * a[1] + 2 * m * t * b[1] + t * t * c[1]]
}
const quadAngle = (a, b, c, t) => {
  const m = 1 - t
  return Math.atan2(2 * m * (b[1] - a[1]) + 2 * t * (c[1] - b[1]), 2 * m * (b[0] - a[0]) + 2 * t * (c[0] - b[0]))
}
const GREENS = ['#A8D5BA', '#B9DEC8', '#8DBF9F']

// Rameau de forsythia : tige principale, petites brindilles, fleurs jaunes et feuilles
function makeTwig({ p0, p1, p2, seed, ts, hang }) {
  const rand = rng(seed)
  const main = `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`
  const sub = []
  const flowers = []
  const leaves = []
  ts.forEach((t, i) => {
    const [x, y] = quad(p0, p1, p2, t)
    const a = quadAngle(p0, p1, p2, t) + (i % 2 ? -1 : 1) * (0.8 + rand() * 0.3)
    const len = 24 + rand() * 20
    const ex = x + Math.cos(a) * len
    const ey = y + Math.sin(a) * len
    sub.push(`M${r1(x)} ${r1(y)} L${r1(ex)} ${r1(ey)}`)
    flowers.push({ x: r1(ex), y: r1(ey), s: r1(0.7 + rand() * 0.25), r: Math.round(rand() * 90) })
    flowers.push({ x: r1(x + Math.cos(a) * len * 0.5), y: r1(y + Math.sin(a) * len * 0.5), s: r1(0.55 + rand() * 0.2), r: Math.round(rand() * 90) })
    leaves.push({ x: r1(x + Math.cos(a) * len * 0.3), y: r1(y + Math.sin(a) * len * 0.3), r: Math.round((a * 180) / Math.PI + 35), s: r1(0.8 + rand() * 0.3), c: GREENS[i % 3] })
  })
  flowers.push({ x: p2[0], y: p2[1], s: 0.75, r: 20 })
  // points d'accroche des œufs suspendus
  const anchors = hang.map(h => {
    const [x, y] = quad(p0, p1, p2, h.t)
    return { x: r1(x), y: r1(y), len: h.len, s: h.s, egg: h.egg, r: h.r, delay: h.delay, dur: h.dur }
  })
  return { twig: { main, sub, flowers, leaves }, anchors }
}

function makeGrass(seed, w, fromX) {
  const rand = rng(seed)
  const out = []
  for (let x = fromX; x < w; x += 9 + rand() * 6) {
    const k = 1 - x / (w * 1.25)
    out.push(blade(x, 172, (12 + rand() * 24) * (0.6 + k * 0.6), (rand() - 0.5) * 16))
  }
  return out
}

function stemTo(x, y, lean, seed) {
  const rand = rng(seed)
  const mx = x + lean * 0.3
  const my = y + (170 - y) * 0.55
  const leafT = 0.55
  return {
    stem: `M${x} ${y} Q${r1(mx)} ${r1(my)} ${r1(x + lean)} 172`,
    leafX: r1(quad([x, y], [mx, my], [x + lean, 172], leafT)[0]),
    leafY: r1(quad([x, y], [mx, my], [x + lean, 172], leafT)[1]),
    leafR: Math.round(-50 - rand() * 30),
  }
}

export default {
  name: 'PaquesHeroDecor',
  data() {
    const left = makeTwig({
      p0: [-10, 12], p1: [130, 4], p2: [305, 52], seed: 7, ts: [0.1, 0.2, 0.4, 0.62, 0.9],
      hang: [
        { t: 0.3, len: 76, s: 0.85, egg: 'lilac', r: 4, delay: 0, dur: 4.6 },
        { t: 0.52, len: 112, s: 0.95, egg: 'yellow', r: -3, delay: 0.9, dur: 5.1 },
        { t: 0.76, len: 58, s: 0.72, egg: 'mint', r: 5, delay: 1.7, dur: 4.2 },
      ],
    })
    const right = makeTwig({
      p0: [-10, 8], p1: [110, 20], p2: [285, 46], seed: 19, ts: [0.12, 0.26, 0.46, 0.7, 0.92],
      hang: [
        { t: 0.34, len: 62, s: 0.78, egg: 'pink', r: -4, delay: 0.4, dur: 4.4 },
        { t: 0.58, len: 98, s: 0.9, egg: 'sky', r: 3, delay: 1.3, dur: 5 },
        { t: 0.82, len: 52, s: 0.7, egg: 'lilac', r: -5, delay: 2, dur: 4.1 },
      ],
    })
    return {
      sides: ['left', 'right'],
      egg: EGG,
      eggs: EGGS,
      patterns: PATTERNS,
      forsythia: FORSYTHIA,
      roundPetal: ROUND_PETAL,
      leaf: LEAF,
      petalDots: Array.from({ length: 5 }, (_, i) => ({
        x: r1(Math.cos((i / 5) * Math.PI * 2) * 3.4),
        y: r1(Math.sin((i / 5) * Math.PI * 2) * 3.4),
      })),
      twigs: { left: left.twig, right: right.twig },
      hanging: { left: left.anchors, right: right.anchors },
      grass: { left: makeGrass(31, 300, 0), right: makeGrass(47, 300, 0) },
      ground: {
        left: {
          bunny: { x: 138, y: 72, s: 0.88 },
          eggs: [
            { x: 176, y: 140, s: 0.78, r: 14, egg: 'pink' },
            { x: 204, y: 152, s: 0.58, r: -12, egg: 'mint' },
          ],
          flowers: [
            { ...stemTo(252, 112, 8, 2), x: 252, y: 112, type: 'daisy', s: 1, r: 10 },
            { ...stemTo(34, 104, -6, 4), x: 34, y: 104, type: 'primula', s: 1.1, r: 30 },
          ],
        },
        right: {
          bunny: null,
          eggs: [
            { x: 62, y: 142, s: 0.88, r: -14, egg: 'yellow' },
            { x: 100, y: 150, s: 0.7, r: 10, egg: 'lilac' },
            { x: 30, y: 154, s: 0.55, r: 18, egg: 'sky' },
          ],
          flowers: [
            { ...stemTo(156, 106, 6, 6), x: 156, y: 106, type: 'daisy', s: 1, r: -8 },
            { ...stemTo(196, 124, -8, 8), x: 196, y: 124, type: 'primula', s: 1, r: 12 },
            { ...stemTo(236, 98, 5, 10), x: 236, y: 98, type: 'daisy', s: 0.9, r: 25 },
          ],
        },
      },
    }
  },
}
</script>

<style scoped>
.paques-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.paques-hero__top {
  position: absolute;
  top: 0;
  width: clamp(160px, 26vw, 360px);
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 4px 6px rgba(61, 53, 80, 0.1));
  animation: paques-hero-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.paques-hero__top--left { left: 0; }
.paques-hero__top--right { right: 0; transform: scaleX(-1); }

.paques-hero__ground {
  position: absolute;
  bottom: 0;
  width: clamp(150px, 24vw, 330px);
  height: auto;
  pointer-events: none;
  animation: paques-hero-in 1.4s cubic-bezier(.2, .7, .2, 1) 0.2s both;
}
.paques-hero__ground--left { left: 0; }
.paques-hero__ground--right { right: 0; transform: scaleX(-1); }

.paques-hero__egg {
  animation: paques-hero-swing 4.5s ease-in-out infinite;
}
@keyframes paques-hero-swing {
  0%, 100% { transform: rotate(-3.5deg); }
  50% { transform: rotate(3.5deg); }
}
@keyframes paques-hero-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (max-width: 640px) {
  .paques-hero__top { width: clamp(130px, 40vw, 200px); }
  .paques-hero__ground { width: clamp(110px, 34vw, 170px); }
}
@media (prefers-reduced-motion: reduce) {
  .paques-hero__top, .paques-hero__ground, .paques-hero__egg { animation: none; }
}
</style>
