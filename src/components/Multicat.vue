<template>
  <div>
    <PageHero title='שידור חשבוניות הסדר למר"מ' crumb='מדריך ממשק מר"מ'
      text='תוכנת מיטל יוצרת קובץ חשבוניות הסדר ומשדרת אותו למר"מ (מולטיקט) בתקשורת אינטרנט. כך עושים את זה, וכך ממלאים את כרטיס העבודה.' />

    <JumpNav label="תוכן העמוד" :links="sections" />

    <section id="how" class="section" aria-labelledby="how-title">
      <div class="wrap">
        <SectionHeading id="how-title">איך משדרים – 4 שלבים</SectionHeading>
        <StepList class="steps"
          :titles="['יצירת הקובץ ממסך הפרמטרים', 'בחירת חתך תאריכים', 'הקובץ מוכן', 'שידור למר&quot;מ']">
          <template #step-1>
            <p>לוחצים על הלחצן "קובץ למולטיקט" בפינה השמאלית התחתונה של מסך הפרמטרים:</p>
            <ol class="key-path">
              <li><kbd>תחזוקת מערכת</kbd></li>
              <li><kbd>פרמטרים</kbd></li>
              <li><kbd>קובץ למולטיקט</kbd></li>
            </ol>
            <figure class="shot">
              <img src="../assets/jpg/image002.jpg" width="483" height="198" loading="lazy"
                alt='מסך הפרמטרים. חץ מסמן את הלחצן "קובץ למולטיקט" בפינה השמאלית התחתונה.'>
              <figcaption>הלחצן "קובץ למולטיקט"</figcaption>
            </figure>
          </template>
          <template #step-2>
            <p>מציינים חתך תאריכים ולוחצים <kbd>אישור</kbd>. אין לשנות רכיבים מתחת לשורת ההגדרות.</p>
            <p>התוכנה סורקת את חשבוניות המס שעונות לקריטריונים של חשבוניות הסדר
              (<AnchorLink target="criteria">ראו למטה</AnchorLink>), מודיעה כמה נמצאו ומציגה אותן בחלון שאפשר להדפיס.</p>
            <figure class="shot">
              <img src="../assets/jpg/image003.jpg" width="400" height="313" loading="lazy"
                alt="חלון יצירת קובץ חיובים למולטיקט: למעלה השדות מתאריך ועד תאריך, מתחתם אזור ההגדרות, ולמטה הלחצנים אישור ויציאה.">
              <figcaption>חלון חתך התאריכים</figcaption>
            </figure>
          </template>
          <template #step-3>
            <p>בסיום נוצר קובץ עם הסיומת <bdi class="code" dir="ltr">.SUP</bdi> בתיקייה "חשבוניות יוצאות".</p>
          </template>
          <template #step-4>
            <p>מפעילים את התוכנית "תקשורת למ.ר.מ". היא מאתרת את הקובץ, משדרת אותו, ומוחקת אותו מהתיקייה "חשבוניות
              יוצאות".</p>
          </template>
        </StepList>
      </div>
    </section>

    <section id="criteria" class="section section--alt" aria-labelledby="criteria-title">
      <div class="wrap">
        <SectionHeading id="criteria-title" lead="משודרות רק חשבוניות מס שעונות על שני התנאים:">אילו חשבוניות
          משודרות?</SectionHeading>
        <div class="criteria">
          <ul>
            <li>
              <span class="tick">
                <BaseIcon name="check" :size="20" :stroke="2.5" />
              </span>
              <span>השדה <strong>קוד מבטח</strong> מכיל ערך</span>
            </li>
            <li>
              <span class="tick">
                <BaseIcon name="check" :size="20" :stroke="2.5" />
              </span>
              <span>השדה <strong>מס תביעה</strong> מכיל ערך</span>
            </li>
          </ul>
          <figure class="shot">
            <img src="../assets/jpg/image005.jpg" width="423" height="161" loading="lazy"
              alt="כותרת כרטיס עבודה: השדה מס הזמנה/תביעה מסומן ומלא, ומתחתיו השדה קוד מבטח עם הערך 5.">
            <figcaption>שני השדות בכותרת כרטיס העבודה</figcaption>
          </figure>
        </div>
        <div class="note" role="note">
          <BaseIcon name="warning" :stroke="2" />
          <div>
            <p class="note-title">שימו לב</p>
            <p>כרטיסי עבודה וחשבוניות זיכוי <strong>אינם משודרים</strong> – רק חשבוניות מס. לזיכוי בהסדר מפיקים
              <strong>חשבונית מס הסדר במינוס</strong>, ולא חשבונית זיכוי.</p>
            <p>לפני סגירת כרטיס עבודה בהסדר לחשבונית מס, ודאו שהמסמך עומד בתנאים של חשבונית הסדר.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="fields" class="section" aria-labelledby="fields-title">
      <div class="wrap">
        <SectionHeading id="fields-title">מילוי כרטיס העבודה</SectionHeading>
        <div class="fields">
          <article class="card">
            <div class="card-head">
              <h3>קוד מבטח</h3>
              <span class="badge">חובה בהסדר</span>
            </div>
            <ul class="bullets">
              <li>שדה כותרת בכרטיס העבודה, המוגדר כשדה טבלאי.</li>
              <li>כשהסמן מגיע לשדה נפתחת טבלת קודי המבטחים – בוחרים ממנה את חברת הביטוח הנכונה.</li>
              <li>בכרטיסי עבודה שאינם בהסדר משאירים את השדה ריק.</li>
              <li>אפשר לערוך את טבלת חברות הביטוח ולהוסיף לה חברות.</li>
            </ul>
            <figure class="shot">
              <img src="../assets/jpg/image004.jpg" width="290" height="238" loading="lazy"
                alt="טבלת קודי המבטחים פתוחה ליד השדה קוד מבטח בכרטיס העבודה. השורה הפניקס, קוד 5, מסומנת.">
              <figcaption>דוגמה: השדה קוד מבטח</figcaption>
            </figure>
          </article>

          <div class="stack">
            <article class="card">
              <h3>מס תיק שמאי</h3>
              <ul class="bullets">
                <li>ברוב המבטחים השדה אינו חובה, אך יש מבטחים שמחייבים אותו.</li>
                <li>אם ממלאים אותו, יש לשמור על המבנה <bdi class="code nowrap" dir="ltr">NNNNNN-NN-NNN</bdi>.</li>
              </ul>
            </article>
            <article class="card">
              <h3>מע"מ מסחרי</h3>
              <ul class="bullets">
                <li>מקלידים בשקלים את סכום המע"מ ששילם הלקוח.</li>
                <li>מיועד רק לתיקונים של רכב חברה, כשהחברה משלמת את המע"מ.</li>
              </ul>
            </article>
            <article class="card">
              <h3>הנחות</h3>
              <ul class="bullets">
                <li>רושמים את ההנחה בגוף כרטיס העבודה – לכל שורה ההנחה שלה.</li>
                <li>אין לתת הנחה כוללת למסמך בעת הסגירה לחשבונית.</li>
              </ul>
            </article>
          </div>

          <article class="card parts">
            <h3>חלפים</h3>
            <ul class="bullets">
              <li>חובה לציין מספר קטלוגי לחלקים מקוריים ותחליפיים – חברת הביטוח דורשת זאת.</li>
              <li>לחלקים משומשים רושמים מק"ט <bdi class="code">X</bdi> או משאירים את השדה ריק.</li>
              <li>לנורות, קליפסים, נוזלים, לוחיות רישוי וכדומה אין חובה במק"ט, אבל חשוב לציין סוג חלק אם יש עליו הנחה
                (אם אין – לסווג כייצור מקומי).</li>
              <li>לכל חלק מציינים סוג חלק. זהו טור טבלאי, ובכניסה אליו נפתחת טבלה אוטומטית.</li>
              <li>בטורים ק.ס (קוד ספק) וספק ממלאים רק אחד: אם לספק יש קוד במר"מ רושמים את הקוד (1–3 ספרות), אחרת את שמו
                בטור "ספק".</li>
              <li>אפשר להקליד את קוד הספק ידנית, או להגדיר את הטור כשדה טבלאי עם שמות הספקים וקודיהם לפי טבלאות מר"מ.
              </li>
            </ul>
            <div class="part-shots">
              <figure class="shot">
                <img src="../assets/jpg/image006.jpg" width="483" height="234" loading="lazy"
                  alt="טבלת סוגי חלקים: 1 מקורי, 2 מקורי תואם, 3 תואם, 4 משופץ, 5 משומש, 6 ייצור מקומי.">
                <figcaption>דוגמה: טבלת סוגי חלקים</figcaption>
              </figure>
              <figure class="shot">
                <img src="../assets/jpg/image007.jpg" width="399" height="228" loading="lazy"
                  alt="טבלת ספקי חלפים שנפתחה מהטור ק.ס, עם קוד ושם לכל ספק. הרשימה המלאה מופיעה בטבלת הקודים בהמשך העמוד.">
                <figcaption>דוגמה: טור קוד ספק</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="codes" class="section section--alt" aria-labelledby="codes-title">
      <div class="wrap">
        <SectionHeading id="codes-title" lead="הקודים שמשמשים בטור ק.ס (קוד ספק).">טבלת קודים לפי מר"מ</SectionHeading>
        <div class="tables">
          <div v-for="table in codeTables" :key="table.id">
            <h3 :id="table.id">{{ table.title }}</h3>
            <table :aria-labelledby="table.id">
              <thead>
                <tr>
                  <th scope="col">קוד</th>
                  <th scope="col">שם</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in table.rows" :key="row.code">
                  <td>{{ row.code }}</td>
                  <td>{{ row.name }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section id="mrm-support" class="section" aria-labelledby="support-title">
      <div class="wrap">
        <div class="support">
          <div>
            <h2 id="support-title">תקלה בשידור? פנו לתמיכה של מר"מ</h2>
            <p>אם הקובץ לא מופיע בתיקייה "חשבוניות יוצאות", או שיש בעיה אחרת בתקשורת למר"מ.</p>
            <p class="small">לקוחות מר"מ עם מולטיקט ושמאית יכולים לבדוק בעצמם אם החשבונית נכנסה לתיק, ולהכניס לכרטיס
              העבודה חלקים ישירות ממערכת המולטיפרייס. להסבר על החיבור למערכת השמאית – פנו לתמיכה של מר"מ.</p>
          </div>
          <div class="support-phone">
            <a href="tel:097488666" class="btn btn--primary">
              <BaseIcon name="phone" :size="20" :stroke="2" /><bdi dir="ltr" class="nowrap">09-7488666</bdi>
            </a>
            <p class="small">שלוחות 326, 327, 328, 329, 319</p>
          </div>
        </div>
      </div>
    </section>

    <HelpBand title="שאלות על התוכנה?" text="לשאלות על תוכנת מיטל – התקשרו אלינו." />
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import JumpNav from './base/JumpNav.vue'
import AnchorLink from './base/AnchorLink.vue'
import SectionHeading from './base/SectionHeading.vue'
import StepList from './base/StepList.vue'
import HelpBand from './base/HelpBand.vue'
import BaseIcon from './base/BaseIcon.vue'
import { importerCodes, partsSupplierCodes } from '../data/mrmCodes'

export default {
  name: 'Multicat',
  components: { PageHero, JumpNav, AnchorLink, SectionHeading, StepList, HelpBand, BaseIcon },
  created() {
    this.sections = [
      { id: 'how', title: 'איך משדרים' },
      { id: 'criteria', title: 'אילו חשבוניות משודרות' },
      { id: 'fields', title: 'מילוי כרטיס העבודה' },
      { id: 'codes', title: 'טבלת קודים' },
      { id: 'mrm-support', title: 'תקלה בשידור' }
    ]
    this.codeTables = [
      { id: 'importers-title', title: 'יבואנים', rows: importerCodes },
      { id: 'suppliers-title', title: 'ספקי חלפים', rows: partsSupplierCodes }
    ]
  }
}
</script>

<style scoped>
.steps {
  max-width: 51rem;
}

.shot {
  width: 100%;
  max-width: 35rem;
  margin-top: 0.25rem;
}

.criteria {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
  align-items: center;
  margin-bottom: 1.5rem;
}

.criteria ul {
  display: grid;
  gap: 1rem;
}

.criteria li {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 1.125rem 1.25rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
  color: var(--navy);
  font-size: 1.125rem;
}

.criteria .shot {
  max-width: none;
  margin-top: 0;
  background: #fff;
}

.tick {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--gradient);
  color: #fff;
}

.note {
  display: flex;
  gap: 1rem;
  padding: 1.375rem 1.5rem;
  border: 1px solid var(--line-pink);
  border-radius: 16px;
  background: var(--surface-pink);
  color: var(--text-body);
  font-size: 1.0625rem;
  line-height: 1.7;
}

.note > svg {
  margin-top: 0.125rem;
  color: var(--purple);
}

.note p + p {
  margin-top: 0.375rem;
}

.note-title {
  font-weight: 800;
  color: var(--navy);
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.stack .card {
  flex-grow: 1;
}

.parts {
  grid-column: 1 / -1;
}

.part-shots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.part-shots .shot {
  max-width: none;
}

.tables {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  align-items: start;
}

.tables h3 {
  margin-bottom: 0.75rem;
  font-size: 1.25rem;
}

table {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 12px;
  border-spacing: 0;
  overflow: hidden;
  background: #fff;
  color: var(--text-body);
}

th,
td {
  padding: 0.5625rem 0.875rem;
  border-bottom: 1px solid #e4e8f0;
  text-align: start;
}

th {
  background: #e9edf7;
  color: var(--navy);
}

th:first-child {
  width: 22%;
}

tbody tr:last-child td {
  border-bottom: 0;
}

td:first-child {
  color: var(--blue);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.support {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 18.75rem;
  gap: 2rem;
  align-items: center;
  padding: 2rem;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: var(--shadow);
  color: var(--text-body);
  font-size: 1.0625rem;
  line-height: 1.7;
}

.support h2 {
  margin-bottom: 0.625rem;
  font-size: 1.625rem;
}

.small {
  margin-top: 0.75rem;
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.support-phone {
  text-align: center;
}

.support-phone .btn {
  width: 100%;
  font-size: 1.25rem;
}

@media (max-width: 1023px) {
  .fields,
  .support {
    grid-template-columns: minmax(0, 1fr);
  }

  .support {
    gap: 1.5rem;
  }
}

@media (max-width: 767px) {
  .criteria,
  .part-shots,
  .tables {
    grid-template-columns: minmax(0, 1fr);
  }

  .note {
    padding: 1.125rem;
  }

  .support {
    padding: 1.25rem;
  }

  .support h2 {
    font-size: 1.375rem;
  }
}
</style>
