<template>
  <section class="section on-dark" aria-labelledby="benefits-title">
    <div class="wrap">
      <SectionHeading id="benefits-title">למה מיטל מחשבים?</SectionHeading>
      <ul class="benefits">
        <li v-for="benefit in benefits" :key="benefit.title">
          <span class="icon-tile">
            <BaseIcon :name="benefit.icon" :size="26" />
          </span>
          <h3>{{ benefit.title }}</h3>
          <p>{{ benefit.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import SectionHeading from './base/SectionHeading.vue'
import BaseIcon from './base/BaseIcon.vue'

export default {
  name: 'Benefits',
  components: { SectionHeading, BaseIcon },
  created() {
    this.benefits = [
      {
        icon: 'box',
        title: 'הכל כלול',
        text: 'חבילה שלמה עם הנהלת חשבונות מובנית – לא מודולים שנקנים בנפרד.'
      },
      {
        icon: 'sliders',
        title: 'גמישות מלאה',
        text: 'עיצוב מסמכים, דוחות, הדפסה ומסכים לפי הצרכים של העסק.'
      },
      {
        icon: 'send',
        title: 'ממשק למר"מ',
        text: 'שידור חשבוניות הסדר לחברות ביטוח בפורמט מר"מ, ישירות מהתוכנה.'
      },
      {
        icon: 'link',
        title: 'קישוריות',
        text: 'ייצוא ל-Excel ו-Word, ולתוכנות הנהלת חשבונות כמו חשבשבת ופיננסית.'
      },
      {
        icon: 'search',
        title: 'נוחות בעבודה',
        text: 'חלונות חיפוש מהירים, חיפוש פונטי ולחיצה כפולה לכל אסמכתא.'
      },
      {
        icon: 'headset',
        title: 'תמיכה אישית',
        text: 'צוות שמכיר את התוכנה ואת העסק שלכם – בטלפון, בלי מוקד.'
      }
    ]
  }
}
</script>

<style scoped>
.benefits {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

li {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: 1.75rem;
  border: 1px solid var(--navy-line);
  border-radius: 16px;
  background: var(--navy-card);
  transition: transform 0.18s ease-out, border-color 0.18s ease-out;
}

li:hover {
  transform: translateY(-4px);
  border-color: var(--periwinkle);
}

h3 {
  font-size: 1.3125rem;
}

p {
  font-size: 1.0625rem;
  color: var(--on-dark-muted);
}

@media (max-width: 1023px) {
  .benefits {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .benefits {
    grid-template-columns: minmax(0, 1fr);
  }

  li {
    gap: 0.75rem;
    padding: 1.375rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  li:hover {
    transform: none;
  }
}

[data-a11y-no-motion] li:hover {
  transform: none;
}
</style>
