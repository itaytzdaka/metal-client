<template>
  <div class="home">
    <Header />
    <Softwares />
    <Benefits />
    <Customers />
    <Contact />
  </div>
</template>

<script>
import Header from './Header.vue'
import Softwares from './Softwares.vue'
import Benefits from './Benefits.vue'
import Customers from './Customers.vue'
import Contact from './Contact.vue'

export default {
  name: 'Home',
  components: {
    Header,
    Softwares,
    Benefits,
    Customers,
    Contact
  }
}
</script>

<style scoped>
/* בדף הבית המקטעים מרווחים יותר והכותרות גדולות יותר מבשאר העמודים */
.home {
  --section-y: 5rem;
  --h2: 2.375rem;
}

@media (max-width: 1023px) {
  .home {
    --section-y: 4rem;
  }
}

@media (max-width: 767px) {
  .home {
    --section-y: 3rem;
    --h2: 1.75rem;
  }
}
</style>
