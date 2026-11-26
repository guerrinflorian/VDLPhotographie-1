<template>
  <!-- Branches de sapin dans les coins du hero, boules qui se balancent, étoiles scintillantes -->
  <div class="noel-hero" aria-hidden="true">
    <svg v-for="side in ['left', 'right']" :key="side" :class="['noel-hero__corner', `noel-hero__corner--${side}`]" viewBox="0 0 340 260">
      <defs>
        <radialGradient v-for="b in baubleColors" :id="`noel-hero-${side}-${b.id}`" :key="b.id" cx="35%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#fff" stop-opacity="0.9" />
          <stop offset="22%" :stop-color="b.light" />
          <stop offset="100%" :stop-color="b.dark" />
        </radialGradient>
      </defs>

      <!-- boules suspendues (derrière les branches) -->
      <g v-for="(o, i) in ornaments" :key="'o' + i" class="noel-ornament" :style="{ transformOrigin: `${o.x}px ${o.y}px`, animationDelay: `${o.delay}s`, animationDuration: `${o.dur}s` }">
        <line :x1="o.x" :y1="o.y" :x2="o.x" :y2="o.y + o.len" stroke="#C9A75A" stroke-width="1" />
        <rect :x="o.x - 4" :y="o.y + o.len - 2" width="8" height="6" rx="1.5" fill="#C9A75A" />
        <circle :cx="o.x" :cy="o.y + o.len + o.r + 3" :r="o.r" :fill="`url(#noel-hero-${side}-${o.color})`" />
        <path :d="`M${o.x - o.r * 0.75} ${o.y + o.len + o.r + 3} Q${o.x} ${o.y + o.len + o.r * 1.5 + 3} ${o.x + o.r * 0.75} ${o.y + o.len + o.r + 3}`" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1.2" />
      </g>

      <!-- branches -->
      <g v-for="(br, bi) in branches" :key="'b' + bi">
        <path :d="br.stem" fill="none" stroke="#4A3A2A" stroke-width="2.4" stroke-linecap="round" />
        <line
          v-for="(n, ni) in br.needles"
          :key="ni"
          :x1="n.x1" :y1="n.y1" :x2="n.x2" :y2="n.y2"
          :stroke="n.c" stroke-width="2.1" stroke-linecap="round"
        />
      </g>

      <!-- baies de houx -->
      <g v-for="(b, i) in berries" :key="'h' + i">
        <circle :cx="b.x" :cy="b.y" r="5" fill="#B5302A" />
        <circle :cx="b.x - 1.5" :cy="b.y - 1.6" r="1.4" fill="#fff" fill-opacity="0.6" />
      </g>
    </svg>

    <svg
      v-for="(s, i) in stars"
      :key="'s' + i"
      class="noel-star"
      :style="{ left: s.x + '%', top: s.y + '%', width: s.size + 'px', animationDelay: s.delay + 's' }"
      viewBox="0 0 24 24"
    >
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#D4AF5A" />
    </svg>
  </div>
</template>

<script>
const GREENS = ['#1F4D33', '#2B6142', '#357452', '#24573A', '#3E8159']

// Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement)
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function makeBranch(p0, p1, p2, seed, needleLen) {
  const rand = rng(seed)
  const needles = []
  const steps = 46
  for (let i = 2; i <= steps; i++) {
    const t = i / steps
    const mt = 1 - t
    const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
    const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
    // tangente
    const tx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
    const ty = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
    const a = Math.atan2(ty, tx)
    const len = needleLen * (1 - t * 0.45) * (0.8 + rand() * 0.4)
    ;[-1, 1].forEach(side => {
      for (let k = 0; k < 2; k++) {
        const ang = a + side * (0.75 + rand() * 0.35) + (k ? 0.25 * side : 0)
        needles.push({
          x1: x, y1: y,
          x2: x + Math.cos(ang) * len,
          y2: y + Math.sin(ang) * len,
          c: GREENS[Math.floor(rand() * GREENS.length)],
        })
      }
    })
  }
  return { stem: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`, needles }
}

export default {
  name: 'NoelHeroDecor',
  data() {
    return {
      baubleColors: [
        { id: 'red', light: '#E25B52', dark: '#8E2421' },
        { id: 'gold', light: '#F4D584', dark: '#B48A2C' },
        { id: 'green', light: '#5FA77A', dark: '#1F4D33' },
      ],
      branches: [
        makeBranch([-10, 18], [130, 40], [300, 20], 11, 26),
        makeBranch([-10, 70], [70, 70], [170, 120], 23, 22),
        makeBranch([60, -10], [110, 40], [200, 50], 37, 18),
      ],
      berries: [{ x: 150, y: 44 }, { x: 160, y: 50 }, { x: 146, y: 54 }],
      ornaments: [
        { x: 92, y: 40, len: 46, r: 15, color: 'red', delay: 0, dur: 4.2 },
        { x: 220, y: 34, len: 28, r: 12, color: 'gold', delay: 0.8, dur: 3.6 },
        { x: 140, y: 100, len: 40, r: 11, color: 'green', delay: 1.4, dur: 4.8 },
        { x: 268, y: 26, len: 58, r: 9, color: 'red', delay: 0.4, dur: 3.9 },
      ],
      stars: [
        { x: 12, y: 62, size: 14, delay: 0 },
        { x: 22, y: 38, size: 10, delay: 1.1 },
        { x: 84, y: 66, size: 12, delay: 0.6 },
        { x: 76, y: 40, size: 9, delay: 1.7 },
        { x: 50, y: 10, size: 11, delay: 2.2 },
        { x: 6, y: 86, size: 9, delay: 1.4 },
        { x: 93, y: 84, size: 13, delay: 0.3 },
      ],
    }
  },
}
</script>

<style scoped>
.noel-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.noel-hero__corner {
  position: absolute;
  top: 0;
  width: clamp(170px, 26vw, 340px);
  height: auto;
  filter: drop-shadow(0 6px 8px rgba(31, 59, 45, 0.18));
  animation: noel-branch-in 1.1s cubic-bezier(.2, .7, .2, 1) both;
}
.noel-hero__corner--left { left: 0; }
.noel-hero__corner--right { right: 0; transform: scaleX(-1); animation-name: noel-branch-in-right; }

.noel-ornament {
  animation: noel-sway 4s ease-in-out infinite;
}
.noel-star {
  position: absolute;
  animation: noel-sparkle 3s ease-in-out infinite;
  opacity: 0;
}

@keyframes noel-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
@keyframes noel-sparkle {
  0%, 100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
  50% { opacity: 0.9; transform: scale(1) rotate(45deg); }
}
@keyframes noel-branch-in {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: none; }
}
@keyframes noel-branch-in-right {
  from { opacity: 0; transform: scaleX(-1) translateY(-30px); }
  to { opacity: 1; transform: scaleX(-1); }
}
@media (max-width: 640px) {
  .noel-star:nth-child(n + 6) { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .noel-ornament, .noel-star, .noel-hero__corner { animation: none; }
  .noel-star { opacity: 0.7; }
}
</style>
