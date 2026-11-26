/**
 * Outils partagés des décors de la Fête des Mères : pivoines, tulipes, cœurs, feuillages.
 * Tout est déterministe (aucun Math.random()).
 */

/** Générateur pseudo-aléatoire à graine. */
export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export const CORAL = '#D98A7A'
export const CORAL_DARK = '#BF6F5F'
export const PEACH = '#F6C9B5'
export const SAGE = ['#A9B79A', '#97A98A', '#B8C4AB', '#8FA68A']

/** Cœur centré sur l'origine (largeur ≈ 21). */
export const HEART = 'M0 6 C-12 -3 -9 -13 -4 -13 C-1.5 -13 0 -11 0 -9.5 C0 -11 1.5 -13 4 -13 C9 -13 12 -3 0 6 Z'
/** Feuille allongée (longueur 20). */
export const LEAF = 'M0 0 C4 -5 14 -5 20 0 C14 5 4 5 0 0 Z'
/** Pétale arrondi de fleurette. */
export const ROUND_PETAL = 'M0 0 C-5.5 -2 -6 -9 0 -9.6 C6 -9 5.5 -2 0 0 Z'
/** Tulipe : tête vers le haut, base à l'origine (hauteur ≈ 27). */
export const TULIP = {
  left: 'M0 4 C-13 3 -17 -9 -13 -23 C-7 -18 -3 -9 0 4 Z',
  right: 'M0 4 C13 3 17 -9 13 -23 C7 -18 3 -9 0 4 Z',
  center: 'M0 4 C-9 -1 -10 -15 0 -29 C10 -15 9 -1 0 4 Z',
  crease: 'M0 -24 C-2 -14 -2 -6 0 1',
}

const r1 = n => Math.round(n * 10) / 10

/** Contour festonné d'un rang de pétales (n lobes, rayon R). */
function scallop(n, R, rot, rand) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2
    const rr = R * (0.94 + rand() * 0.1)
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr, a])
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const [nx, ny, na] = pts[(i + 1) % n]
    const am = (pts[i][2] + (i === n - 1 ? na + Math.PI * 2 : na)) / 2
    d += ` Q${r1(Math.cos(am) * R * 1.32)} ${r1(Math.sin(am) * R * 1.32)} ${r1(nx)} ${r1(ny)}`
  }
  return d + ' Z'
}

const FILLS = [
  ['#FDEDE6', '#FBE0D5', '#F8D0C1', '#F4BFAD', '#EFAB98'], // pivoine pâle
  ['#F7C6B6', '#F2B09D', '#EC9A86', '#E58672', '#D97462'], // pivoine corail
]

/** Pivoine au trait : 5 rangs de pétales festonnés + cœur enroulé (rayon ≈ 30). Variante 0 (pâle) ou 1 (corail). */
export function peonyLayers(seed, variant = 0) {
  const rand = rng(seed)
  const spec = [[9, 30], [8, 24.5], [7, 19], [6, 13.5], [5, 8.5]]
  return spec.map(([n, R], i) => ({
    d: scallop(n, R, rand() * 6.28, rand),
    fill: FILLS[variant][i],
  }))
}
/** Cœur de la pivoine : une petite spirale. */
export const PEONY_CORE = 'M-2.2 1.2 C-2.8 -2.6 2.6 -3.4 3 0.2 C3.2 3.2 -1.2 4.2 -2.4 1.6 M-0.6 0.6 C-0.2 -0.8 1.2 -0.6 1 0.6'

/** Rameau de feuillage : tige courbe + feuilles alternées. */
export function makeSprig({ p0, p1, p2, seed, count = 7, size = 1, from = 0.18 }) {
  const rand = rng(seed)
  const leaves = []
  for (let i = 0; i < count; i++) {
    const t = from + (i / (count - 1 || 1)) * (1 - from)
    const m = 1 - t
    const x = m * m * p0[0] + 2 * m * t * p1[0] + t * t * p2[0]
    const y = m * m * p0[1] + 2 * m * t * p1[1] + t * t * p2[1]
    const ang = Math.atan2(2 * m * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), 2 * m * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]))
    const side = i % 2 ? -1 : 1
    leaves.push({
      x: r1(x),
      y: r1(y),
      r: Math.round(((ang + side * (0.7 + rand() * 0.3)) * 180) / Math.PI),
      s: r1((0.8 + rand() * 0.5) * size * 1.5 * (1 - t * 0.35)),
      c: SAGE[i % SAGE.length],
    })
  }
  // feuille terminale dans l'axe de la tige
  const ta = Math.atan2(p2[1] - p1[1], p2[0] - p1[0])
  leaves.push({ x: p2[0], y: p2[1], r: Math.round((ta * 180) / Math.PI), s: r1(0.7 * size * 1.5), c: SAGE[0] })
  return { stem: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`, leaves }
}

/** Tige d'une tulipe : de sa base (x, y) vers un point d'ancrage, en sens inverse de la tête. */
export function tulipStem(x, y, rotDeg, to, pull = 70) {
  const a = (rotDeg * Math.PI) / 180
  const cx = x - Math.sin(a) * pull
  const cy = y + Math.cos(a) * pull
  return `M${x} ${y} Q${r1(cx)} ${r1(cy)} ${to[0]} ${to[1]}`
}
