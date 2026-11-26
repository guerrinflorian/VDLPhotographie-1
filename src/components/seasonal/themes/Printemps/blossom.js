/**
 * Outils partagés des décors du Printemps (fleurs de cerisier, branches, rameaux).
 * Tout est déterministe : aucun Math.random(), le rendu est identique à chaque chargement.
 */

/** Générateur pseudo-aléatoire à graine (même rendu à chaque chargement). */
export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Pétale de cerisier, légèrement échancré au sommet (rayon ≈ 15,6). */
export const PETAL = 'M0 0 C-7 -4 -8.5 -12 -4.6 -15.6 L0 -12.4 L4.6 -15.6 C8.5 -12 7 -4 0 0 Z'

/** Feuille tendre (longueur 11). */
export const LEAF = 'M0 0 C2.5 -3.2 7.5 -3.4 11 0 C7.5 3.4 2.5 3.2 0 0 Z'

/** Étamines au centre de la fleur : 7 petits filaments terminés par un point. */
export const STAMENS = Array.from({ length: 7 }, (_, i) => {
  const a = (i / 7) * Math.PI * 2 + 0.3
  return {
    x1: Math.cos(a) * 1.6,
    y1: Math.sin(a) * 1.6,
    x2: Math.cos(a) * 5.6,
    y2: Math.sin(a) * 5.6,
  }
})

export const GREENS = ['#A9C596', '#8FAE7E', '#B9D1A8', '#9BBB88']
export const BARK = '#8C6B5B'

const quad = (a, b, c, t) => {
  const m = 1 - t
  return [
    m * m * a[0] + 2 * m * t * b[0] + t * t * c[0],
    m * m * a[1] + 2 * m * t * b[1] + t * t * c[1],
  ]
}
const quadAngle = (a, b, c, t) => {
  const m = 1 - t
  return Math.atan2(2 * m * (b[1] - a[1]) + 2 * t * (c[1] - b[1]), 2 * m * (b[0] - a[0]) + 2 * t * (c[0] - b[0]))
}
const deg = r => (r * 180) / Math.PI
const r1 = n => Math.round(n * 10) / 10

/**
 * Branche de cerisier : tige principale (courbe quadratique), rameaux, fleurs, bourgeons, feuilles.
 * twigs : [{ t, side (1 | -1), len }] -> position sur la tige, côté, longueur.
 * mains : positions (t) de fleurs posées directement sur la tige principale.
 */
export function makeBranch({ p0, p1, p2, seed, twigs, mains = [], width = 3.2 }) {
  const rand = rng(seed)
  const stems = [{ d: `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`, w: width }]
  const blossoms = []
  const buds = []
  const leaves = []

  mains.forEach((t, i) => {
    const [x, y] = quad(p0, p1, p2, t)
    blossoms.push({ x: r1(x), y: r1(y), s: r1(0.65 + rand() * 0.3), r: Math.round(rand() * 72), v: i % 2 })
  })

  twigs.forEach((tw, i) => {
    const [x, y] = quad(p0, p1, p2, tw.t)
    const a = quadAngle(p0, p1, p2, tw.t) + tw.side * (0.55 + rand() * 0.35)
    const len = tw.len * (0.85 + rand() * 0.3)
    const ex = x + Math.cos(a) * len
    const ey = y + Math.sin(a) * len
    const bend = a - tw.side * 0.65
    const cx = x + Math.cos(bend) * len * 0.55
    const cy = y + Math.sin(bend) * len * 0.55
    stems.push({ d: `M${r1(x)} ${r1(y)} Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`, w: 1.7 })

    // fleurs : une au bout du rameau, une plus bas
    blossoms.push({ x: r1(ex), y: r1(ey), s: r1(0.65 + rand() * 0.3), r: Math.round(rand() * 72), v: i % 2 })
    const [mx, my] = quad([x, y], [cx, cy], [ex, ey], 0.5)
    const sm = r1(0.5 + rand() * 0.25)
    if (i % 3 !== 2) blossoms.push({ x: r1(mx), y: r1(my), s: sm, r: Math.round(rand() * 72), v: (i + 1) % 2 })

    // petit rameau secondaire terminé par un bourgeon
    const [sx, sy] = quad([x, y], [cx, cy], [ex, ey], 0.35)
    const sa = a - tw.side * (0.7 + rand() * 0.3)
    const sl = len * 0.38
    const tx = sx + Math.cos(sa) * sl
    const ty = sy + Math.sin(sa) * sl
    stems.push({ d: `M${r1(sx)} ${r1(sy)} L${r1(tx)} ${r1(ty)}`, w: 1.1 })
    buds.push({ x: r1(tx), y: r1(ty), r: Math.round(deg(sa) + 90) })

    // feuilles tendres (une paire discrète le long du rameau)
    ;[0.3, 0.72].forEach((lt, k) => {
      const [lx, ly] = quad([x, y], [cx, cy], [ex, ey], lt)
      leaves.push({
        x: r1(lx), y: r1(ly),
        r: Math.round(deg(a + (k ? -1 : 1) * tw.side * 0.8)),
        s: r1(1 + rand() * 0.5),
        c: GREENS[(i + k) % GREENS.length],
      })
    })
  })

  return { stems, blossoms, buds, leaves }
}

/**
 * Brin fleuri qui pousse depuis le bas (coins du bas du hero) : tige, paires de feuilles, fleur au sommet.
 * lean : décalage horizontal du sommet (px).
 */
export function makeSprig({ x, base, h, lean, seed, flower = 'bloom' }) {
  const rand = rng(seed)
  const p0 = [x, base]
  const p1 = [x + lean * 0.2, base - h * 0.55]
  const p2 = [x + lean, base - h]
  const leaves = []
  ;[0.28, 0.46, 0.64].forEach((t, i) => {
    const [lx, ly] = quad(p0, p1, p2, t)
    const a = quadAngle(p0, p1, p2, t)
    ;[-1, 1].forEach(side => {
      if (i === 2 && side === 1 && rand() > 0.5) return
      leaves.push({
        x: r1(lx), y: r1(ly),
        r: Math.round(deg(a + side * (0.85 + rand() * 0.3))),
        s: r1(0.75 + rand() * 0.45),
        c: GREENS[(i + (side > 0 ? 1 : 0)) % GREENS.length],
      })
    })
  })
  return {
    stem: `M${p0[0]} ${p0[1]} Q${r1(p1[0])} ${r1(p1[1])} ${p2[0]} ${r1(p2[1])}`,
    leaves,
    flower: { x: p2[0], y: r1(p2[1]), s: r1(0.7 + rand() * 0.2), r: Math.round(rand() * 72), type: flower },
  }
}
