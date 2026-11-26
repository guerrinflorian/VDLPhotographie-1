/**
 * Thèmes saisonniers VDL Photographe
 * ----------------------------------
 * Chaque thème définit :
 *  - range(year)  -> [début, fin] (Date, inclusifs, à la journée). La fin peut tomber l'année suivante.
 *  - priority     -> si deux thèmes se chevauchent, le plus prioritaire gagne.
 *  - palette      -> variables CSS appliquées sur <html> (--season-*).
 *  - particles    -> animation légère dans le hero de l'accueil (null = aucune).
 *
 * Les dates se recalculent toutes seules chaque année (Pâques, fête des mères, etc.).
 * Test hors saison : ajouter ?theme=paques ou ?date=2027-04-01 à l'URL (?theme=off pour couper).
 */

const DAY = 24 * 60 * 60 * 1000

const d = (y, m, day) => new Date(y, m - 1, day)
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n)

/** Dimanche de Pâques (algorithme de Meeus / Jones / Butcher, calendrier grégorien). */
export function easterSunday(year) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const dd = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - dd - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return d(year, month, day)
}

/** Fête des mères (France) : dernier dimanche de mai, ou 1er dimanche de juin si c'est la Pentecôte. */
export function mothersDay(year) {
  const lastMay = d(year, 5, 31)
  const lastSunday = addDays(lastMay, -lastMay.getDay())
  const pentecost = addDays(easterSunday(year), 49)
  if (lastSunday.getTime() === pentecost.getTime()) return addDays(lastSunday, 7)
  return lastSunday
}

/** Fête des pères (France) : 3e dimanche de juin. */
export function fathersDay(year) {
  const firstJune = d(year, 6, 1)
  const firstSunday = addDays(firstJune, (7 - firstJune.getDay()) % 7)
  return addDays(firstSunday, 14)
}

const BRAND = {
  accent: '#C2A191',
  accentDark: '#ad8e80',
  soft: '#F7EFE9',
  deep: '#2E2B29',
  highlight: '#C2A191',
  ink: '#2E2B29',
}

export const THEMES = [
  {
    id: 'nouvel-an',
    label: 'Nouvel An',
    priority: 20,
    range: y => [d(y, 12, 30), d(y + 1, 1, 3)],
    palette: { accent: '#B8913F', accentDark: '#94722C', soft: '#F6F0E3', deep: '#1B1B2F', highlight: '#E9C46A', ink: '#1B1B2F' },
    particles: { type: 'confetti', density: 0.4 },
  },
  {
    id: 'hiver',
    label: 'Hiver',
    priority: 5,
    range: y => [d(y, 1, 4), d(y, 1, 31)],
    palette: { accent: '#7C9CB4', accentDark: '#5E7F98', soft: '#EEF3F7', deep: '#22313F', highlight: '#BFD3E2', ink: '#22313F' },
    particles: { type: 'snow', density: 0.35 },
  },
  {
    id: 'saint-valentin',
    label: 'Saint-Valentin',
    priority: 20,
    range: y => [d(y, 2, 1), d(y, 2, 15)],
    palette: { accent: '#C25B6E', accentDark: '#A3445A', soft: '#FBEFF1', deep: '#4A1E2A', highlight: '#F2B5C0', ink: '#3B2328' },
    particles: { type: 'hearts', density: 0.4 },
  },
  {
    id: 'printemps',
    label: 'Printemps',
    priority: 5,
    range: y => [d(y, 2, 16), addDays(easterSunday(y), -15)],
    palette: { accent: '#8FAE7E', accentDark: '#6F8F5F', soft: '#F3F7EF', deep: '#2F3B2A', highlight: '#F4C6CF', ink: '#2F3B2A' },
    particles: { type: 'petals', density: 0.4 },
  },
  {
    id: 'paques',
    label: 'Pâques',
    priority: 20,
    range: y => [addDays(easterSunday(y), -14), addDays(easterSunday(y), 3)],
    palette: { accent: '#B39BC8', accentDark: '#937AAB', soft: '#FBF7EC', deep: '#3D3550', highlight: '#F3D774', ink: '#3D3550' },
    particles: { type: 'petals', density: 0.3 },
  },
  {
    id: 'fete-des-meres',
    label: 'Fête des Mères',
    priority: 30,
    range: y => [addDays(mothersDay(y), -10), mothersDay(y)],
    palette: { accent: '#D98A7A', accentDark: '#BF6F5F', soft: '#FDF1EC', deep: '#4A2C26', highlight: '#F6C9B5', ink: '#3E2A25' },
    particles: { type: 'petals', density: 0.3 },
  },
  {
    id: 'fete-des-peres',
    label: 'Fête des Pères',
    priority: 30,
    range: y => [addDays(fathersDay(y), -10), fathersDay(y)],
    palette: { accent: '#3E5C7E', accentDark: '#2D4662', soft: '#F1F4F8', deep: '#1E2B3A', highlight: '#D9A441', ink: '#1E2B3A' },
    particles: null,
  },
  {
    id: 'ete',
    label: 'Été',
    priority: 5,
    range: y => [d(y, 6, 21), d(y, 8, 31)],
    palette: { accent: '#E0A43B', accentDark: '#C08726', soft: '#FFF7E8', deep: '#1F4E5A', highlight: '#5FB7B2', ink: '#2A3B3F' },
    particles: null,
  },
  {
    id: 'rentree',
    label: 'Rentrée',
    priority: 10,
    range: y => [d(y, 9, 1), d(y, 9, 20)],
    palette: { accent: '#C0503F', accentDark: '#A13D2E', soft: '#F8F3EA', deep: '#2F4538', highlight: '#E8C35A', ink: '#2F3A33' },
    particles: null,
  },
  {
    id: 'automne',
    label: 'Automne',
    priority: 5,
    range: y => [d(y, 9, 21), d(y, 10, 24)],
    palette: { accent: '#B8642E', accentDark: '#994F20', soft: '#FBF2E9', deep: '#4A2618', highlight: '#D9A14A', ink: '#3A2A22' },
    particles: { type: 'leaves', density: 0.35 },
  },
  {
    id: 'halloween',
    label: 'Halloween',
    priority: 20,
    range: y => [d(y, 10, 25), d(y, 11, 2)],
    palette: { accent: '#E07B24', accentDark: '#BF6114', soft: '#FBF1E6', deep: '#2B1D3A', highlight: '#8E5DB8', ink: '#2B1D3A' },
    particles: null,
  },
  {
    id: 'saint-nicolas',
    label: 'Saint-Nicolas',
    priority: 40,
    range: y => [d(y, 12, 1), d(y, 12, 6)],
    palette: { accent: '#A8322D', accentDark: '#86231F', soft: '#FBF3EA', deep: '#5A1A17', highlight: '#D4A84A', ink: '#3B2420' },
    particles: { type: 'snow', density: 0.5 },
  },
  {
    id: 'noel',
    label: 'Noël',
    priority: 30,
    range: y => [d(y, 11, 25), d(y, 12, 29)],
    palette: { accent: '#A63A35', accentDark: '#862B27', soft: '#F8F1E7', deep: '#1F3B2D', highlight: '#D4AF5A', ink: '#2E2B29' },
    particles: { type: 'snow', density: 1 },
  },
]

const startOfDay = date => new Date(date.getFullYear(), date.getMonth(), date.getDate())

/** Le thème actif à une date donnée (ou null = design normal). */
export function getActiveTheme(date = new Date()) {
  const today = startOfDay(date).getTime()
  const y = date.getFullYear()
  let best = null
  for (const theme of THEMES) {
    for (const year of [y - 1, y]) {
      const [start, end] = theme.range(year)
      if (today >= startOfDay(start).getTime() && today < startOfDay(end).getTime() + DAY) {
        if (!best || theme.priority > best.priority) best = theme
      }
    }
  }
  return best
}

export function getThemeById(id) {
  return THEMES.find(t => t.id === id) || null
}

export function paletteToCssVars(palette) {
  const p = { ...BRAND, ...(palette || {}) }
  return {
    '--season-accent': p.accent,
    '--season-accent-dark': p.accentDark,
    '--season-soft': p.soft,
    '--season-deep': p.deep,
    '--season-highlight': p.highlight,
    '--season-ink': p.ink,
  }
}
