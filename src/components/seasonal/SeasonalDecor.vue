<template>
  <component :is="decor" v-if="decor" :theme="theme" class="seasonal-decor" aria-hidden="true" />
</template>

<script>
import registry from './registry'

/** Affiche le décor du thème actif pour une zone donnée (header, logo, hero). */
export default {
  name: 'SeasonalDecor',
  props: {
    part: { type: String, required: true },
  },
  computed: {
    theme() {
      return (this.$season && this.$season.theme) || null
    },
    decor() {
      const entry = this.theme && registry[this.theme.id]
      return (entry && entry[this.part]) || null
    },
  },
}
</script>
