<template>
  <div class="accent-bar" aria-hidden="true"></div>
</template>

<script>
export default {
  name: 'AccentBar'
}
</script>

<style scoped>
.accent-bar {
  width: 56px;
  height: 5px;
  margin-bottom: 1rem;
  border-radius: 3px;
  background: linear-gradient(to left, var(--blue) 75%, var(--magenta) 75%);
}

.on-dark .accent-bar {
  background: linear-gradient(to left, var(--periwinkle) 75%, var(--pink) 75%);
}
</style>
