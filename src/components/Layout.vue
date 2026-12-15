<template>
  <div class="layout">
    <a class="skip" href="#main" @click.prevent="skipToMain">דילוג לתוכן</a>
    <AccessibilityMenu />
    <Navbar />
    <main id="main" ref="main" tabindex="-1">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script>
import AccessibilityMenu from './AccessibilityMenu.vue'
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'

export default {
  name: 'Layout',
  components: {
    AccessibilityMenu,
    Navbar,
    Footer
  },
  methods: {
    skipToMain() {
      this.$refs.main.focus()
    }
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex-grow: 1;
}

.skip {
  position: absolute;
  inset-inline-start: 1rem;
  top: -5rem;
  z-index: 20;
  padding: 0.625rem 1rem;
  border-radius: 6px;
  background: var(--navy);
  color: #fff;
}

.skip:focus {
  top: 0.5rem;
}
</style>
