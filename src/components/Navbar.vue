<template>
  <header class="site-header" @keydown.esc="close">
    <div class="wrap">
      <router-link to="/" class="logo" aria-label="מיטל מחשבים – דף הבית">
        <img src="../assets/svg/Metal-logo.svg" alt="" width="181" height="32">
      </router-link>

      <!-- לפני התפריט בקוד, כדי ש-Tab מהכפתור ייכנס לקישורים שנפתחו -->
      <button ref="toggle" type="button" class="toggle" aria-controls="main-nav" :aria-expanded="open"
        :aria-label="open ? 'סגירת תפריט' : 'פתיחת תפריט'" @click="open = !open">
        <BaseIcon :name="open ? 'close' : 'menu'" :stroke="2" />
      </button>

      <nav id="main-nav" aria-label="ניווט ראשי" :class="{ open }">
        <ul>
          <li v-for="link in links" :key="link.to">
            <router-link :to="link.to" @click="open = false">{{ link.label }}</router-link>
          </li>
        </ul>
      </nav>

      <a class="call" :href="phone.href" :aria-label="'חיוג למיטל מחשבים ' + phone.display">
        <BaseIcon name="phone" :size="20" :stroke="2" />
        <span class="number" dir="ltr">{{ phone.display }}</span>
      </a>
    </div>
  </header>
</template>

<script>
import BaseIcon from './base/BaseIcon.vue'
import { mainNav, phones } from '../data/site'

export default {
  name: 'Navbar',
  components: { BaseIcon },
  data() {
    return {
      open: false
    }
  },
  created() {
    this.links = mainNav
    this.phone = phones[0]
  },
  watch: {
    $route() {
      this.open = false
    }
  },
  methods: {
    close() {
      if (this.open) {
        this.open = false
        this.$refs.toggle.focus()
      }
    }
  }
}
</script>

<style scoped>
.site-header {
  position: relative;
  z-index: 10;
  border-bottom: 1px solid var(--line);
  background: #fff;
}

.wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.875rem;
}

.logo {
  padding-block: 0.5625rem;
}

.logo img {
  width: auto;
  height: 2rem;
}

ul {
  display: flex;
  gap: 0.25rem;
  font-size: 1.0625rem;
  font-weight: 500;
}

nav a {
  display: block;
  padding: 0.625rem 0.875rem;
  text-decoration: none;
}

nav a[aria-current='page'] {
  color: var(--navy);
  font-weight: 700;
  background: linear-gradient(to left, var(--blue) 75%, var(--magenta) 75%) bottom / 100% 3px no-repeat;
}

.call {
  display: inline-flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  min-height: 3rem;
  padding: 0.625rem 1.25rem;
  border-radius: 8px;
  background: var(--blue);
  color: #fff;
  font-size: 1.0625rem;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  transition: background-color 0.18s ease-out;
}

.call:hover {
  background: var(--purple);
  color: #fff;
}

.toggle {
  display: none;
}

/* טקסט מוגדל או מרווח מתפריט הנגישות: התפריט יורד שורה במקום לגלוש */
@media (min-width: 768px) {
  [data-a11y-large] .wrap,
  [data-a11y-spacing] .wrap,
  [data-a11y-large] ul,
  [data-a11y-spacing] ul {
    flex-wrap: wrap;
  }
}

@media (max-width: 767px) {
  .wrap {
    justify-content: flex-start;
    gap: 0.5rem;
    padding-block: 0.625rem;
  }

  .logo {
    margin-inline-end: auto;
  }

  .logo img {
    height: 1.625rem;
  }

  .call,
  .toggle {
    flex: none;
    width: 3rem;
    height: 3rem;
    padding: 0;
    border-radius: 10px;
  }

  .call .number {
    display: none;
  }

  .toggle {
    order: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--line-blue);
    background: #fff;
    color: var(--navy);
    cursor: pointer;
  }

  nav {
    display: none;
    position: absolute;
    inset-inline: 0;
    top: 100%;
    border-bottom: 1px solid var(--line);
    background: #fff;
    box-shadow: var(--shadow);
  }

  nav.open {
    display: block;
  }

  ul {
    flex-direction: column;
    gap: 0;
    padding: 0.5rem var(--gutter) 1rem;
  }

  li + li {
    border-top: 1px solid var(--line);
  }

  nav a {
    padding: 0.875rem 0.25rem;
  }
}
</style>
