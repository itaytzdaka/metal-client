<template>
  <nav class="wrap" :aria-label="label">
    <ul>
      <li v-for="link in links" :key="link.id">
        <AnchorLink :target="link.id" class="jump">
          <span class="arrow" aria-hidden="true">↓</span>{{ link.title }}
        </AnchorLink>
      </li>
    </ul>
  </nav>
</template>

<script>
import AnchorLink from './AnchorLink.vue'

export default {
  name: 'JumpNav',
  components: { AnchorLink },
  props: {
    label: { type: String, required: true },
    links: { type: Array, required: true }
  }
}
</script>

<style scoped>
nav {
  padding-block: 2rem 0.5rem;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
}

ul :deep(.jump) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 100%;
  min-height: 2.75rem;
  padding: 0.625rem 1.125rem;
  border: 1px solid var(--line-blue);
  border-radius: 999px;
  background: #fff;
  color: var(--navy);
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
}

ul :deep(.jump:hover) {
  border-color: var(--purple);
  color: var(--purple);
}

.arrow {
  color: var(--purple);
}

@media (max-width: 1023px) {
  ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  nav {
    padding-block: 1.5rem 0.25rem;
  }

  ul {
    gap: 0.5rem;
  }

  ul :deep(.jump) {
    padding: 0.625rem 0.75rem;
    border-radius: 14px;
    font-size: 0.9375rem;
  }
}
</style>
