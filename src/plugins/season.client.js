import Vue from 'vue'
import { getActiveTheme, getThemeById, paletteToCssVars } from '~/utils/seasons'

/**
 * Détermine le thème saisonnier côté navigateur (le site est généré en statique,
 * donc la date doit être lue chez le visiteur, pas au moment du build).
 *
 * Aperçu hors saison (mémorisé pendant la session de navigation) :
 *   ?theme=noel | ?theme=off | ?date=2027-04-01 | ?theme=auto (réinitialise)
 */
const STORAGE_KEY = 'vdl-season-preview'

function readPreview() {
  let preview = {}
  try {
    preview = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') || {}
  } catch (e) { preview = {} }

  const params = new URLSearchParams(window.location.search)
  if (params.has('theme')) {
    const t = params.get('theme')
    if (t === 'auto') preview = {}
    else preview.theme = t
  }
  if (params.has('date')) preview.date = params.get('date')

  try {
    if (Object.keys(preview).length) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(preview))
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch (e) { /* stockage indisponible : aperçu non mémorisé */ }
  return preview
}

function resolveTheme(preview) {
  if (preview.theme === 'off') return null
  if (preview.theme) {
    const forced = getThemeById(preview.theme)
    if (forced) return forced
  }
  if (preview.date) {
    const [y, m, dd] = preview.date.split('-').map(Number)
    if (y && m && dd) return getActiveTheme(new Date(y, m - 1, dd))
  }
  return getActiveTheme(new Date())
}

export default (ctx, inject) => {
  const state = Vue.observable({ theme: null, ready: false })

  const theme = resolveTheme(readPreview())
  const root = document.documentElement
  if (theme) {
    root.setAttribute('data-season', theme.id)
    const vars = paletteToCssVars(theme.palette)
    Object.keys(vars).forEach(k => root.style.setProperty(k, vars[k]))
  }

  // Le thème est exposé après l'hydratation pour ne pas créer d'écart avec le HTML statique.
  window.onNuxtReady(() => {
    state.theme = theme
    state.ready = true
  })

  inject('season', state)
}
