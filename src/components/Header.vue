<template>
  <section class="hero on-dark" aria-labelledby="page-title">
    <div class="picture">
      <img src="../assets/webp/hero.webp" alt="" width="1245" height="500">
    </div>
    <div class="wrap">
      <div class="content">
        <AccentBar />
        <p class="eyebrow">בית תוכנה ישראלי · מאז 2003 · מעל 500 עסקים</p>
        <h1 id="page-title" tabindex="-1">תוכנה לניהול מוסך, מגרש רכב וחברת השכרה – כולל הנהלת חשבונות</h1>
        <p class="lead">חבילה אחת שלמה המותקנת במחשב העסק: כרטיסי עבודה, חשבוניות, מלאי, קופה ובנקים, דוחות וממשק
          למר"מ – בלי מודולים נפרדים.</p>
        <div class="actions">
          <AnchorLink target="contact" class="btn btn--light">לתיאום הדגמה</AnchorLink>
          <AnchorLink target="products" class="btn btn--outline">לכל המוצרים</AnchorLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import AccentBar from './base/AccentBar.vue'
import AnchorLink from './base/AnchorLink.vue'

export default {
  name: 'Header',
  components: { AccentBar, AnchorLink }
}
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 64px));
}

.picture,
.picture::after {
  position: absolute;
  inset: 0;
}

.picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 100% 30%;
}

.picture::after {
  content: '';
  background:
    repeating-linear-gradient(0deg, rgba(12, 18, 44, 0.28) 0 2px, transparent 2px 6px),
    linear-gradient(270deg, rgb(30, 42, 82) 0%, rgba(30, 42, 82, 0.95) 42%, rgba(30, 42, 82, 0.5) 54%, rgba(58, 87, 163, 0.12) 66%, rgba(147, 64, 127, 0.25) 100%);
}

.wrap {
  position: relative;
  padding-block: 7rem 9.5rem;
}

.content {
  max-width: 35rem;
}

.eyebrow {
  margin-bottom: 0.75rem;
  font-size: 1.0625rem;
  font-weight: 500;
  color: var(--on-dark-muted);
}

h1 {
  margin-bottom: 1.25rem;
  font-size: clamp(2.625rem, 4.2vw, 3.25rem);
  line-height: 1.12;
}

.lead {
  margin-bottom: 2rem;
  font-size: 1.25rem;
  color: var(--on-dark);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* טקסט מוגדל מגיע עד החלק הבהיר של התמונה, ולכן מכהים את כולה */
@media (min-width: 1024px) {
  [data-a11y-large] .picture::after,
  [data-a11y-contrast='high'] .picture::after {
    background: rgba(10, 18, 48, 0.88);
  }
}

/* בטאבלט ובמובייל התמונה עוברת מעל הטקסט */
@media (max-width: 1023px) {
  .hero {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 40px));
  }

  .picture {
    position: relative;
    height: 21.25rem;
  }

  .picture img {
    object-position: 45% 30%;
  }

  .picture::after {
    background:
      repeating-linear-gradient(0deg, rgba(12, 18, 44, 0.28) 0 2px, transparent 2px 6px),
      linear-gradient(180deg, rgba(147, 64, 127, 0.22) 0%, rgba(58, 87, 163, 0.12) 45%, rgb(30, 42, 82) 100%);
  }

  .wrap {
    padding-block: 0.5rem 5.5rem;
  }

  .content {
    max-width: 46rem;
  }

  .eyebrow {
    font-size: 0.9375rem;
  }

  h1 {
    font-size: 2.625rem;
  }

  .lead {
    margin-bottom: 1.5rem;
    font-size: 1.1875rem;
  }
}

@media (max-width: 767px) {
  .picture {
    height: 15.625rem;
  }

  .picture img {
    object-position: 24% 30%;
  }

  .wrap {
    padding-block: 0.25rem 4.5rem;
  }

  h1 {
    font-size: 1.875rem;
  }

  .lead {
    font-size: 1.0625rem;
  }

  .actions {
    flex-direction: column;
  }
}
</style>
