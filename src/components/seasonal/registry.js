/**
 * Décors SVG par thème (chargés à la demande : seul le thème actif est téléchargé).
 *
 * Chaque dossier themes/<Nom>/ contient :
 *  - HeaderDecor.vue : frise fine accrochée sous l'entête (toutes les pages)
 *  - LogoDecor.vue   : petit accessoire posé sur le logo de l'entête
 *  - HeroDecor.vue   : décor des coins du hero de la page d'accueil
 */
const theme = name => ({
  header: () => import(`./themes/${name}/HeaderDecor.vue`),
  logo: () => import(`./themes/${name}/LogoDecor.vue`),
  hero: () => import(`./themes/${name}/HeroDecor.vue`),
})

export default {
  'nouvel-an': theme('NouvelAn'),
  hiver: theme('Hiver'),
  'saint-valentin': theme('SaintValentin'),
  printemps: theme('Printemps'),
  paques: theme('Paques'),
  'fete-des-meres': theme('FeteDesMeres'),
  'fete-des-peres': theme('FeteDesPeres'),
  ete: theme('Ete'),
  rentree: theme('Rentree'),
  automne: theme('Automne'),
  halloween: theme('Halloween'),
  'saint-nicolas': theme('SaintNicolas'),
  noel: theme('Noel'),
}
