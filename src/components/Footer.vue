<template>
  <footer class="on-dark">
    <div class="wrap">
      <span>© 2003–{{ year }} מיטל מחשבים. כל הזכויות שמורות.</span>
      <nav aria-label="קישורי תחתית">
        <ul>
          <li><router-link to="/multicat">מדריך ממשק מר"מ</router-link></li>
          <li v-for="link in legalNav" :key="link.to"><router-link :to="link.to">{{ link.label }}</router-link></li>
          <li><router-link to="/sitemap">מפת אתר</router-link></li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import { legalNav } from '../data/site'

const year = new Date().getFullYear()
</script>

<style scoped>
footer {
  background: var(--navy-deep);
  color: var(--on-dark-muted);
  font-size: 0.9375rem;
}

.wrap,
ul {
  display: flex;
  flex-wrap: wrap;
}

.wrap {
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  padding-block: 2rem;
}

ul {
  gap: 0 1.25rem;
}

a {
  display: block;
  padding-block: 0.625rem;
  color: #fff;
}

a:hover {
  color: var(--pink);
}

/* מקום לכפתור הנגישות, שצף בפינה השמאלית התחתונה */
@media (max-width: 1439px) {
  .wrap {
    padding-bottom: 5.5rem;
  }
}

@media (max-width: 767px) {
  .wrap {
    padding-top: 1.5rem;
  }
}
</style>
