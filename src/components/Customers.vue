<template>
  <section class="section" aria-labelledby="customers-title">
    <div class="wrap">
      <SectionHeading id="customers-title"
        lead="מוסכי מכונאות, פחחות, חשמל ומיזוג, חלפים, מגרשי רכב, פירוק, השכרה ועוד.">מעל 500 בתי עסק עובדים
        איתנו</SectionHeading>
      <ul class="logos">
        <li v-for="customer in customers" :key="customer.name">
          <img :src="customer.src" :alt="customer.name" loading="lazy">
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import SectionHeading from './base/SectionHeading.vue'

export default {
  name: 'Customers',
  components: { SectionHeading },
  created() {
    this.customers = [
      { src: require('../assets/customers/מוסך המיישרים.jpg'), name: 'המיישרים – פחחות וצבע' },
      { src: require('../assets/customers/מוסך איכות.jpg'), name: 'ב.ד. מוסך איכות הרכב בע"מ' },
      { src: require('../assets/customers/מוסך יעקב.jpg'), name: 'מוסך יעקב' },
      { src: require('../assets/customers/מוסך לירון בעמ.jpg'), name: 'מוסך לירון בע"מ' },
      { src: require('../assets/customers/מוסך צמרת רפי אסרף בעמ.jpg'), name: 'צמרת – פחחות וצבע לרכב' },
      { src: require('../assets/customers/מוסך רעים בעמ.jpg'), name: 'מוסך רעים בע"מ' }
    ]
  }
}
</script>

<style scoped>
.section {
  --h2: 2rem;
  padding-block: calc(var(--section-y) * 0.9);
}

.logos {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1rem;
}

li {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  padding: 0.625rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}

img {
  max-height: 100%;
  object-fit: contain;
  border-radius: 6px;
}

@media (max-width: 1023px) {
  .logos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .section {
    --h2: 1.625rem;
  }

  .logos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
  }
}
</style>
