/**
 * Formes partagées des décors d'automne (feuilles, glands, champignons).
 * Chaque feuille est dessinée pointe vers le haut (-y), l'extrémité du pétiole sur (0, off).
 * Pour la poser, on la translate de (0, -off) : le pétiole tombe alors sur l'origine du repère.
 */

export const LEAF_KINDS = {
  // feuille d'érable (5 lobes)
  maple: {
    off: 11,
    d: 'M0 -12 L2.2 -7 L5 -8.5 L4.2 -3.5 L9 -5.5 L7.5 -1 L11 1 L6.5 3 L7.5 6.5 L2.5 5.5 L0.8 6 L0.8 11 L-0.8 11 L-0.8 6 L-2.5 5.5 L-7.5 6.5 L-6.5 3 L-11 1 L-7.5 -1 L-9 -5.5 L-4.2 -3.5 L-5 -8.5 L-2.2 -7 Z',
    vein: 'M0 8 L0 -9 M0 4 L-6.5 0 M0 4 L6.5 0 M0 0 L-4 -5.5 M0 0 L4 -5.5',
  },
  // feuille de chêne (lobes arrondis)
  oak: {
    off: 12,
    d: 'M0 -12 C3 -12 3.5 -9 4.5 -8 C7 -8.5 8 -6 6.5 -4.5 C9 -3.5 8.5 -0.5 6 0 C8 2 7 5 4.5 5 C5 7 3 8.5 1 8 L0.6 12 L-0.6 12 L-1 8 C-3 8.5 -5 7 -4.5 5 C-7 5 -8 2 -6 0 C-8.5 -0.5 -9 -3.5 -6.5 -4.5 C-8 -6 -7 -8.5 -4.5 -8 C-3.5 -9 -3 -12 0 -12 Z',
    vein: 'M0 10 L0 -10 M0 6 L-4 3 M0 6 L4 3 M0 1 L-5 -3 M0 1 L5 -3 M0 -4 L-3 -6.5 M0 -4 L3 -6.5',
  },
  // petite feuille lancéolée (bouleau, charme)
  birch: {
    off: 9,
    d: 'M0 -10 C5.5 -6 5.5 3 0.5 9 L-0.5 9 C-5.5 3 -5.5 -6 0 -10 Z',
    vein: 'M0 9 L0 -8 M0 4 L-3 0 M0 4 L3 0 M0 -1 L-2.4 -4.5 M0 -1 L2.4 -4.5',
  },
}

// Rouille, ocre, bordeaux, cuivre, brun, ocre pâle (palette du thème : #B8642E / #D9A14A / #4A2618)
export const LEAF_COLORS = ['#B8642E', '#D9A14A', '#8E2F2A', '#C9742F', '#A24A22', '#E0B86A']
export const LEAF_KIND_LIST = ['maple', 'oak', 'birch', 'maple', 'oak']

/** Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement). */
export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Point et angle (radians) d'une courbe de Bézier quadratique. */
export function quad(p0, p1, p2, t) {
  const mt = 1 - t
  const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0]
  const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
  const tx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
  const ty = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
  return { x, y, a: Math.atan2(ty, tx) }
}

/** Transforme un angle de direction (radians) en rotation SVG d'une feuille pointe vers le haut. */
export const leafRot = a => (a * 180) / Math.PI + 90

/** Une branche = courbe de Bézier + rameaux + feuilles disposées de part et d'autre. */
export function makeBranch({ p0, p1, p2, seed, n, scale, w = 2.6, twigAt = [0.36, 0.64], colors = LEAF_COLORS }) {
  const rand = rng(seed)
  const leaves = []
  const twigs = []
  const color = () => colors[Math.floor(rand() * colors.length)]
  const leaf = (x, y, a, s) => {
    const kind = LEAF_KIND_LIST[Math.floor(rand() * LEAF_KIND_LIST.length)]
    leaves.push({
      x, y, k: LEAF_KINDS[kind], c: color(),
      rot: Math.round(leafRot(a) * 10) / 10,
      s: Math.round(s * (kind === 'birch' ? 1.15 : 1) * 100) / 100,
      delay: Math.round(rand() * 40) / 10,
      dur: 4 + rand() * 2.4,
    })
  }
  for (let i = 1; i <= n; i++) {
    const t = 0.1 + (0.9 * i) / n
    const { x, y, a } = quad(p0, p1, p2, t)
    const side = i % 2 ? 1 : -1
    leaf(x, y, a + side * (0.7 + rand() * 0.6), scale * (1.15 - t * 0.35) * (0.85 + rand() * 0.3))
  }
  // feuille terminale
  const end = quad(p0, p1, p2, 1)
  leaf(end.x, end.y, end.a, scale * 0.8)
  // rameaux secondaires portant 2 feuilles
  twigAt.forEach((t, i) => {
    const { x, y, a } = quad(p0, p1, p2, t)
    const side = i % 2 ? -1 : 1
    const ta = a + side * 0.85
    const len = 30 + rand() * 14
    const x2 = x + Math.cos(ta) * len
    const y2 = y + Math.sin(ta) * len
    twigs.push({ x1: x, y1: y, x2, y2 })
    leaf(x2, y2, ta + 0.25, scale * 0.95)
    leaf(x + Math.cos(ta) * len * 0.55, y + Math.sin(ta) * len * 0.55, ta - side * 0.8, scale * 0.8)
  })
  return {
    stem: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`,
    w, twigs, leaves,
  }
}
