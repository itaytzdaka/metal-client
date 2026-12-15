<template>
  <!-- מקטע של טקסט רציף, לעמודי מידע כמו הצהרת נגישות ומדיניות פרטיות -->
  <section class="text-section" :aria-labelledby="id">
    <h2 :id="id">{{ title }}</h2>
    <slot></slot>
  </section>
</template>

<script>
export default {
  name: 'TextSection',
  props: {
    id: { type: String, required: true },
    title: { type: String, required: true }
  }
}
</script>

<style scoped>
.text-section {
  max-width: 48rem;
  color: var(--text-body);
  font-size: 1.0625rem;
  line-height: 1.75;
}

.text-section + .text-section {
  margin-top: 2.5rem;
}

h2 {
  margin-bottom: 0.75rem;
  font-size: 1.625rem;
}

.text-section > :slotted(* + *) {
  margin-top: 0.75rem;
}

@media (max-width: 767px) {
  .text-section + .text-section {
    margin-top: 2rem;
  }

  h2 {
    font-size: 1.375rem;
  }
}
</style>
