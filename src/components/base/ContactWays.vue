<template>
  <ul class="bullets">
    <li>בטלפון:
      <template v-for="(phone, index) in phones" :key="phone.href">
        <template v-if="index"> או </template>
        <a :href="phone.href"><bdi dir="ltr" class="nowrap">{{ phone.display }}</bdi></a>
      </template>
    </li>
    <li><router-link to="/#contact">בטופס יצירת הקשר</router-link> שבדף הבית</li>
  </ul>
</template>

<script>
import { phones } from '../../data/site'

export default {
  name: 'ContactWays',
  created() {
    this.phones = phones
  }
}
</script>
