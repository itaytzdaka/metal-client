<template>
  <div>
    <PageHero title="הורדות ועדכונים" text="קבצי עדכון ותוכניות עזר ללקוחות מיטל מחשבים." />

    <section class="wrap files" aria-labelledby="files-title">
      <SectionHeading id="files-title">קבצים להורדה</SectionHeading>
      <article>
        <span class="icon-tile file-icon">
          <BaseIcon name="box" :size="32" />
        </span>
        <div class="info">
          <div class="name">
            <h3>תוכנית סוף שנה {{ taxYear }}</h3>
            <span class="badge">חדש</span>
          </div>
          <p>תוכנית העזר למעבר לשנת המס החדשה.</p>
          <p class="meta">קובץ דחוס ZIP · <router-link to="/end-year">הוראות סוף שנה ←</router-link></p>
        </div>
        <a :href="'/downloads/' + taxYear + '.zip'" download class="btn btn--primary">
          <BaseIcon name="download" :size="22" :stroke="2" />
          <span>הורדת הקובץ<span class="visually-hidden"> – תוכנית סוף שנה {{ taxYear }}</span></span>
        </a>
      </article>
    </section>

    <section class="wrap warning" aria-labelledby="warning-title">
      <div class="box">
        <span class="icon-tile icon-tile--light">
          <BaseIcon name="shield" :stroke="2" />
        </span>
        <div class="text">
          <h2 id="warning-title">הדפדפן או Windows מציגים אזהרת אבטחה?</h2>
          <p>זה צפוי בקבצי התקנה. כדי להמשיך:</p>
          <div class="grid messages">
            <div class="message">
              <h3>הודעה בעברית</h3>
              <ol class="key-path">
                <li><kbd>מידע נוסף</kbd></li>
                <li><kbd>הפעל בכל מקרה</kbd></li>
              </ol>
            </div>
            <div class="message">
              <h3>הודעה באנגלית</h3>
              <ol class="key-path" dir="ltr" lang="en">
                <li><kbd>More info</kbd></li>
                <li><kbd>Run anyway</kbd></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>

    <HelpBand title="נתקלתם בבעיה בהורדה?" text="התקשרו אלינו ונעזור לכם להתקין." />
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import SectionHeading from './base/SectionHeading.vue'
import HelpBand from './base/HelpBand.vue'
import BaseIcon from './base/BaseIcon.vue'
import { taxYear } from '../data/site'

export default {
  name: 'Downloads',
  components: { PageHero, SectionHeading, HelpBand, BaseIcon },
  created() {
    this.taxYear = taxYear
  }
}
</script>

<style scoped>
.files {
  padding-block: var(--section-y) 1.5rem;
}

article {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  padding: 1.75rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  box-shadow: var(--shadow);
}

.file-icon {
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 18px;
}

.info {
  flex: 1;
  min-width: 0;
  font-size: 1.0625rem;
  color: var(--text-body);
}

.name {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem 0.625rem;
  margin-bottom: 0.375rem;
}

.name h3 {
  font-size: 1.5rem;
}

.info .meta {
  margin-top: 0.25rem;
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.warning {
  padding-block: 1.5rem 4rem;
}

.box {
  display: flex;
  gap: 1.5rem;
  padding: 1.75rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--surface-alt);
}

.text {
  flex: 1;
  min-width: 0;
}

.text h2 {
  margin-bottom: 0.5rem;
  font-size: 1.375rem;
}

.text > p {
  margin-bottom: 1.25rem;
  font-size: 1.0625rem;
  color: var(--text-body);
}

.messages {
  --col: 18.75rem;
  gap: 1rem;
}

.message {
  padding: 1.125rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}

.message h3 {
  margin-bottom: 0.625rem;
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.key-path {
  font-size: 1.0625rem;
}

/* באנגלית המסלול נקרא משמאל לימין, אבל מיושר לימין כמו שאר העמוד */
.key-path[dir='ltr'] {
  justify-content: flex-end;
}

@media (max-width: 1023px) {
  article .btn {
    width: 100%;
  }

  .messages {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }
}

@media (max-width: 767px) {
  .files {
    padding-bottom: 1rem;
  }

  article,
  .box {
    gap: 1.125rem;
    padding: 1.25rem;
  }

  .file-icon {
    align-self: flex-start;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 14px;
  }

  .name h3 {
    font-size: 1.3125rem;
  }

  .warning {
    padding-block: 1rem 3rem;
  }

  .box {
    flex-direction: column;
  }

  .text h2 {
    font-size: 1.25rem;
  }

  .key-path {
    font-size: 0.9375rem;
  }
}
</style>
