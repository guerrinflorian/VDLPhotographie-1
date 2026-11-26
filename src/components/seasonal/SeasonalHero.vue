<template>
  <div v-if="theme" class="seasonal-hero" aria-hidden="true">
    <SeasonalParticles
      v-if="theme.particles"
      :key="theme.id"
      :type="theme.particles.type"
      :density="theme.particles.density"
      :colors="theme.particles.colors || null"
    />
    <SeasonalDecor part="hero" />
  </div>
</template>

<script>
import SeasonalDecor from './SeasonalDecor.vue'
import SeasonalParticles from './SeasonalParticles.vue'

/** Couche décorative du hero de l'accueil : animation + décor SVG du thème actif. */
export default {
  name: 'SeasonalHero',
  components: { SeasonalDecor, SeasonalParticles },
  computed: {
    theme() {
      return (this.$season && this.$season.theme) || null
    },
  },
}
</script>

<style scoped>
.seasonal-hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}
</style>
