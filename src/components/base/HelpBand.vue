<template>
  <section class="help on-dark" aria-labelledby="help-title">
    <div class="wrap">
      <div class="text">
        <h2 id="help-title">{{ title }}</h2>
        <p>{{ text }}</p>
      </div>
      <div class="actions">
        <a v-for="(phone, index) in phones" :key="phone.href" :href="phone.href" class="btn"
          :class="index ? 'btn--outline' : 'btn--light'"><bdi dir="ltr" class="nowrap">{{ phone.display }}</bdi></a>
      </div>
    </div>
  </section>
</template>

<script>
import { phones } from '../../data/site'

export default {
  name: 'HelpBand',
  props: {
    title: { type: String, required: true },
    text: { type: String, required: true }
  },
  created() {
    this.phones = phones
  }
}
</script>

<style scoped>
.wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 3rem;
}

.text {
  flex: 1 1 20rem;
}

h2 {
  margin-bottom: 0.375rem;
  font-size: 1.625rem;
}

p {
  font-size: 1.0625rem;
  color: var(--on-dark-muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 767px) {
  .wrap {
    padding-block: 2.25rem;
  }

  .text {
    flex-basis: 100%;
  }

  .actions {
    flex-direction: column;
    width: 100%;
  }
}
</style>
