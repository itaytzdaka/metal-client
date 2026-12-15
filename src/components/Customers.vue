<template>
  <section class="section" aria-labelledby="customers-title">
    <div class="wrap">
      <div class="head">
        <SectionHeading id="customers-title"
          lead="מוסכי מכונאות, פחחות, חשמל ומיזוג, חלפים, מגרשי רכב, פירוק, השכרה ועוד.">מעל 500 בתי עסק עובדים
          איתנו</SectionHeading>
        <button type="button" class="toggle" @click="paused = !paused">
          <BaseIcon :name="paused ? 'play' : 'pause'" :size="20" :stroke="2.5" />
          {{ paused ? 'הפעלת התנועה' : 'עצירת התנועה' }}
        </button>
      </div>

      <div class="carousel" @pointerenter="hovered = $event.pointerType === 'mouse'" @pointerleave="hovered = false">
        <!-- אחרי הלקוח האחרון מופיעים עותקים של הלקוחות, כדי שהמעבר חזרה להתחלה לא ייראה -->
        <ul ref="track" :class="{ jumping }" :style="{ '--index': index }">
          <li v-for="customer in customers" :key="customer.name">
            <img :src="customer.src" :alt="customer.name">
          </li>
          <li v-for="customer in customers" :key="'copy-' + customer.name" class="copy" aria-hidden="true">
            <img :src="customer.src" alt="">
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './base/SectionHeading.vue'
import BaseIcon from './base/BaseIcon.vue'
import { customers } from '../data/customers'

// כל כמה שניות עוברים לכרטיס הבא
const SECONDS_PER_CARD = 3

export default {
  name: 'Customers',
  components: { SectionHeading, BaseIcon },
  data() {
    return {
      index: 0,
      jumping: false,
      paused: false,
      hovered: false
    }
  },
  computed: {
    running() {
      return !this.paused && !this.hovered
    }
  },
  watch: {
    running(running) {
      running ? this.start() : this.stop()
    }
  },
  created() {
    this.customers = customers
  },
  mounted() {
    this.start()
  },
  beforeUnmount() {
    this.stop()
  },
  methods: {
    start() {
      this.stop()
      this.timer = setInterval(this.next, SECONDS_PER_CARD * 1000)
    },
    stop() {
      clearInterval(this.timer)
    },
    async next() {
      if (document.hidden) return
      // הגענו לעותקים: חוזרים להתחלה בלי אנימציה, ומשם ממשיכים כרגיל
      if (this.index === customers.length) {
        this.jumping = true
        this.index = 0
        await this.$nextTick()
        if (!this.$refs.track) return
        this.$refs.track.getBoundingClientRect() // מחיל את הקפיצה לפני שהאנימציה חוזרת
        this.jumping = false
      }
      this.index++
    }
  }
}
</script>

<style scoped>
.section {
  --h2: 2rem;
  --per-view: 6;
  --gap: 1rem;
  padding-block: calc(var(--section-y) * 0.9);
}

.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
}

.toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  margin-bottom: 1.75rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--line-blue);
  border-radius: 999px;
  background: #fff;
  color: var(--navy);
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
}

.toggle:hover {
  border-color: var(--purple);
  color: var(--purple);
}

.carousel {
  overflow: hidden;
}

/* צעד אחד = רוחב כרטיס ועוד רווח. בעברית הכרטיס הבא נמצא משמאל, ולכן זזים ימינה */
ul {
  display: flex;
  gap: var(--gap);
  transform: translateX(calc(var(--index) * (100% + var(--gap)) / var(--per-view)));
  transition: transform 0.6s ease-in-out;
}

ul.jumping {
  transition: none;
}

li {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc((100% - (var(--per-view) - 1) * var(--gap)) / var(--per-view));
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
  .section {
    --per-view: 4;
  }
}

@media (max-width: 767px) {
  .section {
    --h2: 1.625rem;
    --per-view: 3;
    --gap: 0.75rem;
  }

  .head {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .toggle {
    margin-bottom: 1.25rem;
  }
}

@media (max-width: 599px) {
  .section {
    --per-view: 2;
  }
}

/* מי שביקש במערכת ההפעלה פחות תנועה מקבל רשת קבועה עם כל הלוגואים */
@media (prefers-reduced-motion: reduce) {
  .toggle,
  .copy {
    display: none;
  }

  ul {
    flex-wrap: wrap;
    justify-content: center;
    transform: none;
    transition: none;
  }
}

/* אותו דבר כשבוחרים "עצירת תנועה" בתפריט הנגישות */
[data-a11y-no-motion] .toggle,
[data-a11y-no-motion] .copy {
  display: none;
}

[data-a11y-no-motion] ul {
  flex-wrap: wrap;
  justify-content: center;
  transform: none;
}
</style>
