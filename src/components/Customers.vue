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

      <div class="carousel" :class="{ paused }">
        <!-- שתי רשימות זהות ברצף: כשהראשונה יוצאת מהמסך השנייה תופסת את מקומה, והלולאה נראית רציפה -->
        <div class="track" :style="{ animationDuration: customers.length * 3 + 's' }">
          <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : null">
            <li v-for="customer in customers" :key="customer.name">
              <img :src="customer.src" :alt="copy === 1 ? customer.name : ''">
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHeading from './base/SectionHeading.vue'
import BaseIcon from './base/BaseIcon.vue'
import { customers } from '../data/customers'

export default {
  name: 'Customers',
  components: { SectionHeading, BaseIcon },
  data() {
    return {
      paused: false
    }
  },
  created() {
    this.customers = customers
  }
}
</script>

<style scoped>
.section {
  --h2: 2rem;
  --tile: 11.5rem;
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

/* הקצוות נמוגים, כדי שהלוגואים לא ייחתכו בחדות */
.carousel {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to left, transparent, #000 4%, #000 96%, transparent);
  mask-image: linear-gradient(to left, transparent, #000 4%, #000 96%, transparent);
}

.track {
  display: flex;
  width: max-content;
  animation: slide linear infinite;
}

/* מעבר עם העכבר עוצר, כדי שאפשר יהיה להסתכל על לוגו */
.carousel:hover .track,
.paused .track {
  animation-play-state: paused;
}

/* בעברית הרשימה השנייה נמצאת משמאל, ולכן זזים ימינה בדיוק ברוחב של רשימה אחת */
@keyframes slide {
  to {
    transform: translateX(50%);
  }
}

ul {
  flex: none;
  display: flex;
  gap: var(--gap);
  padding-inline-end: var(--gap);
}

li {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--tile);
  height: var(--tile);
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

@media (max-width: 767px) {
  .section {
    --h2: 1.625rem;
    --tile: 9rem;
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

/* מי שביקש במערכת ההפעלה פחות תנועה מקבל רשת קבועה עם כל הלוגואים */
@media (prefers-reduced-motion: reduce) {
  .toggle,
  ul[aria-hidden] {
    display: none;
  }

  .carousel {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .track {
    width: auto;
  }

  ul {
    flex: 1;
    flex-wrap: wrap;
    justify-content: center;
    padding: 0;
  }
}
</style>
