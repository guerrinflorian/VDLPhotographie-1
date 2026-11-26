/**
 * Outils partagés des décors de Pâques : œufs pastel aux motifs fins, générateur à graine.
 * Repère local de l'œuf : x de -22 à 22, y de -26 (pointe) à 30 (base).
 */

/** Générateur pseudo-aléatoire à graine (rendu identique à chaque chargement). */
export function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export const EGG = 'M0 -26 C14 -26 22 -4 22 8 C22 22 12 30 0 30 C-12 30 -22 22 -22 8 C-22 -4 -14 -26 0 -26 Z'

/** Couleurs pastel + motif de chaque œuf. */
export const EGGS = [
  { id: 'lilac', light: '#DCCFEA', base: '#B39BC8', ink: '#FFFFFF', pattern: 'zigzag' },
  { id: 'mint', light: '#D8EEDF', base: '#A8D5BA', ink: '#FFFFFF', pattern: 'dots' },
  { id: 'yellow', light: '#FBEDB5', base: '#F3D774', ink: '#FFFFFF', pattern: 'waves' },
  { id: 'pink', light: '#FBE5EA', base: '#F4C6CF', ink: '#FFFFFF', pattern: 'flowers' },
  { id: 'sky', light: '#D9EAF4', base: '#A9CDE3', ink: '#FFFFFF', pattern: 'chevrons' },
  { id: 'cream', light: '#FFFFFF', base: '#EFE6D4', ink: '#B39BC8', pattern: 'meridians' },
]

const r1 = n => Math.round(n * 10) / 10

// zigzag : trois lignes brisées horizontales
const zig = y => {
  let d = `M-22 ${y}`
  for (let i = 0; i < 8; i++) d += ` l5.5 ${i % 2 ? 4 : -4}`
  return d
}
// vagues douces
const wave = y => `M-22 ${y} q5.5 -5 11 0 t11 0 t11 0 t11 0`
// chevrons imbriqués
const chev = y => `M-22 ${y - 6} L0 ${y + 6} L22 ${y - 6}`

export const PATTERNS = {
  zigzag: [zig(-6), zig(5), zig(16)],
  waves: [wave(-9), wave(-1), wave(13), wave(21)],
  chevrons: [chev(-8), chev(2), chev(12), chev(22)],
  meridians: ['M0 -26 C-9 -12 -9 18 0 30', 'M0 -26 C9 -12 9 18 0 30', 'M0 -26 C-17 -8 -17 18 0 30', 'M0 -26 C17 -8 17 18 0 30'],
  dots: (() => {
    const out = []
    ;[-14, -5, 4, 13, 22].forEach((y, row) => {
      for (let x = -20 + (row % 2) * 4.5; x <= 22; x += 9) out.push({ x: r1(x), y })
    })
    return out
  })(),
  flowers: [{ x: -8, y: -6 }, { x: 8, y: 6 }, { x: -7, y: 17 }],
}

/** Brin d'herbe courbe, ancré en (x, base). */
export function blade(x, base, h, lean) {
  const f = n => n.toFixed(1)
  return `M${f(x)} ${f(base)} Q${f(x + lean * 0.3)} ${f(base - h * 0.6)} ${f(x + lean)} ${f(base - h)} Q${f(x + lean * 0.5 + 3)} ${f(base - h * 0.5)} ${f(x + 3.5)} ${f(base)} Z`
}

/** Fleur de forsythia à 4 pétales fins (rayon ≈ 11). */
export const FORSYTHIA = 'M0 0 C-3.4 -2.6 -3.6 -8.6 0 -11 C3.6 -8.6 3.4 -2.6 0 0 Z'
/** Pétale rond (primevère). */
export const ROUND_PETAL = 'M0 0 C-5 -2 -5.5 -8 0 -8.4 C5.5 -8 5 -2 0 0 Z'
/** Feuille longue et fine. */
export const LEAF = 'M0 0 C3 -3 9 -3.2 13 0 C9 3.2 3 3 0 0 Z'
