<template>
  <div class="section-heading">
    <AccentBar />
    <h2 :id="id">
      <slot></slot>
    </h2>
    <p v-if="lead">{{ lead }}</p>
  </div>
</template>

<script>
import AccentBar from './AccentBar.vue'

export default {
  name: 'SectionHeading',
  components: { AccentBar },
  props: {
    id: { type: String, required: true },
    lead: { type: String, default: '' }
  }
}
</script>

<style scoped>
.section-heading {
  margin-bottom: 1.75rem;
}

h2 {
  font-size: var(--h2);
}

p {
  margin-top: 0.5rem;
  font-size: 1.125rem;
  color: var(--text-muted);
}

.on-dark p {
  color: var(--on-dark-muted);
}

@media (max-width: 767px) {
  .section-heading {
    margin-bottom: 1.25rem;
  }

  p {
    font-size: 1.0625rem;
  }
}
</style>
