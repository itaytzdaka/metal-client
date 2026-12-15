<template>
  <div>
    <PageHero title="מפת אתר" text="כל עמודי האתר במקום אחד." />
    <section class="section">
      <div class="wrap groups">
        <nav v-for="group in groups" :key="group.title" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <ul>
            <li v-for="link in group.links" :key="link.label">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import { mainNav, legalNav } from '../data/site'
import { products } from '../data/products'

export default {
  name: 'Sitemap',
  components: { PageHero },
  created() {
    this.groups = [
      {
        title: 'ראשי',
        links: [{ to: '/', label: 'דף הבית' }, { to: '/#contact', label: 'יצירת קשר' }]
      },
      {
        title: 'התוכנות שלנו',
        links: products.map((product) => ({ to: product.path, label: product.title }))
      },
      {
        title: 'מידע ותמיכה',
        links: [...mainNav, { to: '/multicat', label: 'מדריך ממשק מר"מ' }]
      },
      { title: 'נגישות ופרטיות', links: legalNav }
    ]
  }
}
</script>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
  gap: 2rem;
}

h2 {
  margin-bottom: 0.5rem;
  font-size: 1.375rem;
}

a {
  display: inline-block;
  padding-block: 0.625rem;
  font-size: 1.0625rem;
}
</style>
