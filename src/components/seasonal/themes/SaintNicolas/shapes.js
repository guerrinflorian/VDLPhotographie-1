/**
 * Formes partagées des décors de la Saint-Nicolas, décrites en primitives SVG simples
 * (path / circle / ellipse) que les composants rendent avec <component :is="p.t" v-bind="p.a" />.
 * Les ornements « suspendus » ont leur point d'attache en haut au centre : x = 0, y = top.
 */

export const RED = '#A8322D'
export const RED_DARK = '#86231F'
export const WINE = '#5A1A17'
export const GOLD = '#D4A84A'
export const GOLD_LIGHT = '#F2D27A'
export const GOLD_DARK = '#B58A2E'
export const GINGER = '#A9703F'
export const GINGER_DARK = '#7B4A28'
export const ICING = '#FFF3DC'

const P = (d, fill, o = {}) => ({ t: 'path', a: { d, fill, ...o } })
const C = (cx, cy, r, fill, o = {}) => ({ t: 'circle', a: { cx, cy, r, fill, ...o } })
const E = (cx, cy, rx, ry, fill, o = {}) => ({ t: 'ellipse', a: { cx, cy, rx, ry, fill, ...o } })

const HEART = 'M0 14 C-8 8 -8 1 -3.6 1 C-1.8 1 -0.5 2 0 3.2 C0.5 2 1.8 1 3.6 1 C8 1 8 8 0 14 Z'

/** Petits ornements (≈ 16 px de haut) : pain d'épices, mandarine, étoile dorée, cœur. */
export const ORNAMENTS = {
  man: {
    top: 1.5,
    parts: [
      P('M0 1.5 C2 1.5 3.2 2.8 3.2 4.6 C3.2 5.8 2.6 6.6 2 7 L5.2 7.2 C6.4 7.2 6.9 8.7 5.8 9.2 L3.4 10 L5 14.2 C5.5 15.5 4.3 16.4 3.3 15.7 L0 13.2 L-3.3 15.7 C-4.3 16.4 -5.5 15.5 -5 14.2 L-3.4 10 L-5.8 9.2 C-6.9 8.7 -6.4 7.2 -5.2 7.2 L-2 7 C-2.6 6.6 -3.2 5.8 -3.2 4.6 C-3.2 2.8 -2 1.5 0 1.5 Z', GINGER, { stroke: GINGER_DARK, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }),
      C(-1.1, 4.1, 0.5, ICING),
      C(1.1, 4.1, 0.5, ICING),
      P('M-1.4 5.6 Q0 6.8 1.4 5.6', 'none', { stroke: ICING, 'stroke-width': 0.5, 'stroke-linecap': 'round' }),
      C(0, 8.6, 0.65, ICING),
      C(0, 11, 0.65, ICING),
      P('M-5.6 8.3 L-2.8 8.3 M2.8 8.3 L5.6 8.3 M-4.6 14.3 L-3.6 12 M4.6 14.3 L3.6 12', 'none', { stroke: ICING, 'stroke-width': 0.6, 'stroke-linecap': 'round' }),
    ],
  },
  mandarin: {
    top: 0,
    parts: [
      E(0, 6.6, 5.6, 5, '#E8862A'),
      E(1.2, 8.4, 4, 2.6, '#C96A14', { 'fill-opacity': 0.35 }),
      E(-2.2, 4.6, 1.7, 1, '#fff', { 'fill-opacity': 0.45, transform: 'rotate(-30 -2.2 4.6)' }),
      P('M0 1.8 L0 0.4', 'none', { stroke: '#5C7A3E', 'stroke-width': 1, 'stroke-linecap': 'round' }),
      P('M0.4 1.8 C2 -0.6 5 -0.6 6 0.4 C4.6 2 2 2.4 0.4 1.8 Z', '#6F8F4E'),
    ],
  },
  star: {
    top: 1,
    parts: [
      P('M0 1 L1.9 5.6 L7 5.9 L3.1 9.1 L4.4 14 L0 11.3 L-4.4 14 L-3.1 9.1 L-7 5.9 L-1.9 5.6 Z', GOLD, { stroke: GOLD_DARK, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }),
      P('M0 3.2 L0.9 5.8 L3.4 6 L1.5 7.6 L2 10.2 L0 8.8 L-2 10.2 L-1.5 7.6 L-3.4 6 L-0.9 5.8 Z', GOLD_LIGHT, { 'fill-opacity': 0.85 }),
    ],
  },
  heart: {
    top: 1,
    parts: [
      P(HEART, GINGER, { stroke: GINGER_DARK, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }),
      P(HEART, 'none', { transform: 'translate(0 2.6) scale(0.72)', stroke: ICING, 'stroke-width': 0.8, 'stroke-dasharray': '1.3 1.3', 'stroke-linecap': 'round' }),
    ],
  },
}

/** Nœud de ruban rouge centré sur (0, 0). */
export const BOW = [
  P('M-1 0 C-8 -9 -19 -8 -17 1 C-16 8 -6 6 -1 0 Z', RED, { stroke: RED_DARK, 'stroke-width': 0.6 }),
  P('M1 0 C8 -9 19 -8 17 1 C16 8 6 6 1 0 Z', RED, { stroke: RED_DARK, 'stroke-width': 0.6 }),
  P('M-1 2 L-10 18 L-5.5 16 L-2.5 20.5 L1 3 Z', RED_DARK),
  P('M1 2 L10 18 L5.5 16 L2.5 20.5 L-1 3 Z', RED),
  P('M-13 -2 C-11 -4 -8 -3.5 -6 -1.5 M13 -2 C11 -4 8 -3.5 6 -1.5', 'none', { stroke: '#fff', 'stroke-opacity': 0.28, 'stroke-width': 1, 'stroke-linecap': 'round' }),
  E(0, 0.8, 3.2, 3.6, RED_DARK),
  P('M-1.6 -0.6 Q0 -1.6 1.6 -0.6', 'none', { stroke: GOLD, 'stroke-width': 0.9, 'stroke-linecap': 'round' }),
]

/** Mitre d'évêque posée sur le sol : x de 5 à 41, base en y = 46, pointe en (24, 2). */
export const MITRE = [
  P('M7 46 L9 22 C10 12 16 6 24 2 C32 6 38 12 39 22 L41 46 Z', RED),
  P('M24 2 C32 6 38 12 39 22 L41 46 L24 46 Z', WINE, { 'fill-opacity': 0.25 }),
  P('M21 4.5 L27 4.5 L27 46 L21 46 Z', GOLD),
  P('M9 22 C10 12 16 6 24 2 C32 6 38 12 39 22', 'none', { stroke: GOLD, 'stroke-width': 1.1, 'stroke-linecap': 'round' }),
  P('M24 11 L24 26 M19 16 L29 16', 'none', { stroke: RED, 'stroke-width': 2, 'stroke-linecap': 'round' }),
  P('M6.5 37 L41.5 37 L41 46 L7 46 Z', GOLD),
  P('M6.5 37 L41.5 37', 'none', { stroke: GOLD_LIGHT, 'stroke-width': 1 }),
  C(12, 41.5, 1.1, ICING),
  C(18, 41.5, 1.1, ICING),
  C(30, 41.5, 1.1, ICING),
  C(36, 41.5, 1.1, ICING),
  P('M30 46 L36 57 L33 55 L30 58 L27 46 Z', RED_DARK),
  P('M29.5 58 L36.5 57', 'none', { stroke: GOLD, 'stroke-width': 1.2, 'stroke-linecap': 'round' }),
]

/** Générateur pseudo-aléatoire déterministe (même rendu à chaque chargement). */
export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Point d'une courbe de Bézier quadratique. */
export function quad(p0, p1, p2, t) {
  const mt = 1 - t
  return {
    x: mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
    y: mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1],
  }
}
