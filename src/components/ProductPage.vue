<template>
  <div>
    <PageHero :title="product.title" :text="product.intro" />

    <section class="section" aria-labelledby="features-title">
      <div class="wrap features">
        <div class="list">
          <SectionHeading id="features-title">מה כוללת התוכנה</SectionHeading>
          <ul class="bullets">
            <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
          </ul>
          <ul class="links">
            <li><router-link to="/specs">למפרט הטכני המלא ←</router-link></li>
            <li v-if="product.guide"><router-link to="/multicat">למדריך ממשק מר"מ ←</router-link></li>
          </ul>
        </div>
        <img class="photo" :src="product.image" alt="" :style="{ objectPosition: product.imagePosition }">
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="shots-title">
      <div class="wrap">
        <SectionHeading id="shots-title" lead="לחיצה על צילום פותחת אותו בגודל מלא.">מסכים מתוך התוכנה</SectionHeading>
        <div class="grid shots" :class="{ single: product.screenshots.length === 1 }">
          <figure v-for="shot in product.screenshots" :key="shot.src" class="shot">
            <a :href="shot.src" target="_blank" rel="noopener">
              <img :src="shot.src" :alt="'צילום מסך: ' + shot.caption + ' (נפתח בלשונית חדשה)'" loading="lazy">
            </a>
            <figcaption>{{ shot.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <HelpBand title="רוצים לראות את זה בפעולה?" :text="'נשמח לתאם הדגמה של ' + product.title + '.'" />
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import SectionHeading from './base/SectionHeading.vue'
import HelpBand from './base/HelpBand.vue'
import { products } from '../data/products'

export default {
  name: 'ProductPage',
  components: { PageHero, SectionHeading, HelpBand },
  props: {
    id: { type: String, required: true }
  },
  computed: {
    product() {
      return products.find((product) => product.id === this.id)
    }
  }
}
</script>

<style scoped>
.features {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: start;
}

.bullets {
  font-size: 1.125rem;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
  margin-top: 1.25rem;
  font-weight: 700;
}

.links a {
  display: block;
  padding-block: 0.625rem;
  color: var(--purple);
}

.links a:hover {
  color: var(--blue);
}

.photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 16px;
}

.shot {
  background: #fff;
}

.shot a {
  display: block;
}

.shot img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
}

.single {
  max-width: 45rem;
}

@media (max-width: 1023px) {
  .features {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .photo {
    aspect-ratio: 16 / 9;
  }
}

@media (max-width: 767px) {
  .bullets {
    font-size: 1.0625rem;
  }
}
</style>
