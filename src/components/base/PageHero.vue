<template>
  <section class="page-hero on-dark" aria-labelledby="page-title">
    <div class="wrap">
      <nav aria-label="פירורי לחם">
        <ol>
          <li><router-link to="/">דף הבית</router-link></li>
          <li aria-current="page">{{ crumb || title }}</li>
        </ol>
      </nav>
      <AccentBar />
      <h1 id="page-title" tabindex="-1">{{ title }}</h1>
      <p>{{ text }}</p>
      <slot></slot>
    </div>
  </section>
</template>

<script>
import AccentBar from './AccentBar.vue'

export default {
  name: 'PageHero',
  components: { AccentBar },
  props: {
    title: { type: String, required: true },
    text: { type: String, default: '' },
    // שם העמוד בפירורי הלחם, כשהוא שונה מהכותרת
    crumb: { type: String, default: '' }
  }
}
</script>

<style scoped>
.page-hero {
  padding-block: 3rem 6.5rem;
  background:
    repeating-linear-gradient(0deg, rgba(12, 18, 44, 0.28) 0 2px, transparent 2px 6px),
    linear-gradient(270deg, rgba(30, 42, 82, 0) 30%, rgba(58, 87, 163, 0.45) 75%, rgba(147, 64, 127, 0.45) 100%),
    var(--navy);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 48px));
}

nav {
  margin-block: -0.625rem 0.875rem;
  font-size: 0.9375rem;
}

li {
  padding-block: 0.625rem;
}

ol {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  color: var(--on-dark-muted);
}

li + li::before {
  content: '›';
  content: '›' / '';
  margin-inline-end: 0.5rem;
}

a {
  display: inline-block;
  padding-block: 0.625rem;
  margin-block: -0.625rem;
  color: #fff;
}

a:hover {
  color: var(--pink);
}

h1 {
  margin-bottom: 0.75rem;
  font-size: 3rem;
  line-height: 1.15;
}

p {
  max-width: 40rem;
  font-size: 1.25rem;
  color: var(--on-dark);
}

@media (max-width: 1023px) {
  .page-hero {
    padding-block: 2.5rem 6rem;
  }

  h1 {
    font-size: 2.625rem;
  }
}

@media (max-width: 767px) {
  .page-hero {
    padding-block: 1.5rem 5rem;
  }

  h1 {
    font-size: 2rem;
  }

  p {
    font-size: 1.0625rem;
  }
}
</style>
