<template>
  <div>
    <PageHero title="מפרט טכני" text="המפרט הטכני תקף בכל מוצרי התוכנה שלנו:">
      <ul class="products" aria-label="מוצרי התוכנה">
        <li v-for="product in products" :key="product.id">
          <router-link :to="product.path">{{ product.title }}</router-link>
        </li>
      </ul>
    </PageHero>

    <JumpNav class="jumps" label="קפיצה לנושא" :links="groups" />

    <section v-for="(group, index) in groups" :id="group.id" :key="group.id" class="section"
      :class="{ 'section--alt': index % 2 === 0 }" :aria-labelledby="group.id + '-title'">
      <div class="wrap">
        <SectionHeading :id="group.id + '-title'">{{ group.title }}</SectionHeading>
        <div class="grid">
          <article v-for="item in group.items" :key="item.title" class="card">
            <div class="card-head">
              <span class="icon-tile icon-tile--sm">
                <BaseIcon :name="item.icon" />
              </span>
              <h3>{{ item.title }}</h3>
            </div>
            <ul class="bullets">
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <HelpBand title="רוצים לראות את זה בפעולה?" text="נשמח לתאם הדגמה של התוכנה המתאימה לעסק שלכם." />
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import JumpNav from './base/JumpNav.vue'
import SectionHeading from './base/SectionHeading.vue'
import HelpBand from './base/HelpBand.vue'
import BaseIcon from './base/BaseIcon.vue'
import { specGroups } from '../data/specs'
import { products } from '../data/products'

export default {
  name: 'Specs',
  components: { PageHero, JumpNav, SectionHeading, HelpBand, BaseIcon },
  created() {
    this.groups = specGroups
    this.products = products
  }
}
</script>

<style scoped>
.products {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;
}

.products a {
  display: block;
  padding: 0.5rem 0.875rem;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
}

.products a:hover {
  background: rgba(255, 255, 255, 0.2);
}

.jumps {
  margin-bottom: 1.5rem;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 0.875rem;
}
</style>
