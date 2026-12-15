<template>
  <div>
    <PageHero :title="'מעבר לשנת המס ' + taxYear" text="הוראות לעדכון פרמטר שנת המס בתוכנת מיטל." crumb="סוף שנה" />

    <section class="wrap when" aria-labelledby="when-title">
      <SectionHeading id="when-title">מתי מבצעים?</SectionHeading>
      <div class="dates">
        <div class="date">
          <span class="icon-tile">
            <BaseIcon name="calendar-night" :size="26" />
          </span>
          <p><span class="label">בסוף יום העבודה</span><span class="day">31/12/{{ taxYear - 1 }}</span></p>
        </div>
        <p class="or">או</p>
        <div class="date">
          <span class="icon-tile">
            <BaseIcon name="calendar-day" :size="26" />
          </span>
          <p><span class="label">בבוקר</span><span class="day">01/01/{{ taxYear }}</span></p>
        </div>
      </div>
    </section>

    <section class="wrap how" aria-labelledby="how-title">
      <SectionHeading id="how-title">איך מעדכנים – 4 שלבים</SectionHeading>
      <div class="columns">
        <StepList :titles="['פתיחת מסך הפרמטרים', 'עדכון שנת המס', 'בדיקת חתך התאריכים', 'שמירה']">
          <template #step-1>
            <p>מהתפריט הראשי:</p>
            <ol class="key-path">
              <li><kbd>תחזוקת מערכת</kbd></li>
              <li><kbd>פרמטרים</kbd></li>
              <li><kbd>כללי</kbd></li>
            </ol>
            <p>הלחצן "כללי" נמצא בפינה השמאלית העליונה של המסך.</p>
          </template>
          <template #step-2>
            <p>משנים את <strong>פרמטר שנת מס</strong> ל-<strong class="year">{{ taxYear }}</strong>.</p>
          </template>
          <template #step-3>
            <p>מוודאים שחתך התאריכים החוקיים הוא לפחות עד <strong>31/12/{{ taxYear }}</strong>.</p>
          </template>
          <template #step-4>
            <p>לוחצים <kbd>אישור</kbd> למטה בצד ימין – וזהו.</p>
          </template>
        </StepList>

        <div class="aside">
          <figure class="shot">
            <img :src="screenshot" width="393" height="276"
              :alt="'מסך הפרמטרים, לשונית כללי. חיצים מסמנים את הלשונית כללי, את השדה שנת מס עם הערך ' + taxYear + ', ואת השדה עד תאריך עם הערך 31/12/' + taxYear + '.'">
            <figcaption>מסך הפרמטרים: השדות שיש לעדכן</figcaption>
          </figure>
          <div class="file">
            <span class="icon-tile icon-tile--light">
              <BaseIcon name="download" :size="20" :stroke="2" />
            </span>
            <div>
              <p class="file-name">תוכנית סוף שנה {{ taxYear }}</p>
              <p class="meta">קובץ ZIP · <router-link to="/form14.htm">לעמוד ההורדות ←</router-link></p>
            </div>
          </div>
        </div>
      </div>

      <div class="wishes">
        <p class="wish">בהצלחה, ובברכת שנה מוצלחת.</p>
        <p class="from">צוות מיטל מחשבים</p>
      </div>
    </section>

    <HelpBand title="צריכים עזרה בעדכון?" text="התקשרו אלינו ונעבור על זה יחד." />
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import SectionHeading from './base/SectionHeading.vue'
import StepList from './base/StepList.vue'
import HelpBand from './base/HelpBand.vue'
import BaseIcon from './base/BaseIcon.vue'
import { taxYear } from '../data/site'

export default {
  name: 'EndYear',
  components: { PageHero, SectionHeading, StepList, HelpBand, BaseIcon },
  created() {
    this.taxYear = taxYear
    this.screenshot = require('../assets/jpg/2027.jpg')
  }
}
</script>

<style scoped>
.when {
  padding-block: var(--section-y) 1.5rem;
}

.dates {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.date {
  flex: 1 1 17.5rem;
  display: flex;
  align-items: center;
  gap: 1.125rem;
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  box-shadow: var(--shadow);
}

.label,
.day {
  display: block;
}

.label {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--purple);
}

.day {
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.4;
  color: var(--navy);
}

.or {
  flex: none;
  align-self: center;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface-alt);
  color: var(--text-muted);
  font-weight: 700;
}

.how {
  padding-block: 2.5rem 4rem;
}

.columns {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: start;
}

.columns strong {
  color: var(--navy);
}

.columns .year {
  padding: 0.0625rem 0.5rem;
  border-radius: 6px;
  background: var(--surface-pink);
  color: var(--purple);
}

.aside {
  display: grid;
  gap: 1.25rem;
}

.file {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.375rem;
  border: 1px solid var(--line);
  border-radius: 16px;
}

.file-name {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--navy);
}

.meta {
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.wishes {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 1rem;
  margin-top: 3rem;
  padding: 1.5rem 1.75rem;
  border: 1px solid var(--line-pink);
  border-radius: 16px;
  background: var(--surface-pink);
}

.wish {
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--navy);
}

.from {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--purple);
}

@media (max-width: 1023px) {
  .how {
    padding-block: 2rem 3.5rem;
  }

  .columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }

  .wishes {
    margin-top: 2.5rem;
  }
}

@media (max-width: 767px) {
  .when {
    padding-bottom: 1rem;
  }

  .dates {
    flex-flow: column nowrap;
    gap: 0.625rem;
  }

  .date {
    flex-flow: row wrap;
    flex-basis: auto;
    gap: 1rem;
    padding: 1.125rem;
  }

  .day {
    font-size: 1.5rem;
  }

  .or {
    width: 2.5rem;
    height: 2.5rem;
  }

  .how {
    padding-block: 1.75rem 3rem;
  }

  .columns {
    gap: 2rem;
  }

  .wishes {
    margin-top: 2rem;
    padding: 1.25rem;
  }

  .wish {
    font-size: 1.1875rem;
  }
}
</style>
