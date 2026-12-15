<template>
  <svg aria-hidden="true" focusable="false" :width="size" :height="size" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" :stroke-width="stroke" stroke-linecap="round" stroke-linejoin="round"
    v-html="icons[name]"></svg>
</template>

<script>
import icons from '../../data/icons'

export default {
  name: 'BaseIcon',
  props: {
    name: { type: String, required: true },
    size: { type: Number, default: 24 },
    stroke: { type: Number, default: 1.8 }
  },
  created() {
    this.icons = icons
  }
}
</script>

<style scoped>
svg {
  flex: none;
}
</style>
