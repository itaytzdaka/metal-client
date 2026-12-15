<template>
  <section id="products" class="section" aria-labelledby="products-title">
    <div class="wrap">
      <SectionHeading id="products-title" lead="בחרו את התוכנה שמתאימה לסוג העסק שלכם.">התוכנות שלנו</SectionHeading>
      <div class="products">
        <article v-for="product in products" :key="product.id">
          <img :src="product.image" alt="" :style="{ objectPosition: product.imagePosition }">
          <h3>{{ product.title }}</h3>
          <p>{{ product.summary }}</p>
          <router-link :to="product.path">למידע על {{ product.title }} ←</router-link>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './base/SectionHeading.vue'
import { products } from '../data/products'

export default {
  name: 'Softwares',
  components: { SectionHeading },
  created() {
    this.products = products
  }
}
</script>

<style scoped>
.products {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

article {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: 12px;
}

img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 8px;
}

h3 {
  font-size: 1.375rem;
}

p {
  flex-grow: 1;
  color: var(--text-body);
}

a {
  padding-block: 0.625rem;
  margin-block: -0.375rem -0.625rem;
  color: var(--purple);
  font-weight: 700;
}

a:hover {
  color: var(--blue);
}

@media (max-width: 1023px) {
  .products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 599px) {
  .products {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
