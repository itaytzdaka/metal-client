<template>
  <div>
    <PageHero title="מדיניות פרטיות" text="איזה מידע האתר אוסף, למה הוא משמש, ומה הזכויות שלכם." />

    <div class="wrap section">
      <TextSection id="summary" title="בקצרה">
        <ul class="bullets">
          <li>הפרטים האישיים היחידים שאנחנו מבקשים הם אלה שבטופס יצירת הקשר.</li>
          <li>הפרטים משמשים אותנו כדי לענות לכם, ואנחנו לא מוכרים אותם.</li>
          <li>אין באתר עוגיות (cookies), כלי פרסום או כלים למעקב אחר גולשים.</li>
          <li>אם בחרתם התאמות בתפריט הנגישות, הן נשמרות בדפדפן שלכם בלבד ולא נשלחות אלינו.</li>
        </ul>
      </TextSection>

      <TextSection id="controller" title="מי אחראי על המידע">
        <p>{{ businessName }} היא בעלת השליטה במידע שנמסר דרך האתר. אפשר לפנות אלינו:</p>
        <ContactWays />
        <p>המדיניות חלה על האתר בלבד, ולא על המידע שלקוחותינו מנהלים בתוכנות שלנו.</p>
      </TextSection>

      <TextSection id="collected" title="איזה מידע נאסף">
        <p>בטופס יצירת הקשר אנחנו מבקשים שם מלא, טלפון ותוכן הפנייה. אפשר להוסיף גם כתובת אימייל.</p>
        <p>אתם לא חייבים לפי חוק למסור את הפרטים, והמסירה תלויה ברצונכם. בלי שם, טלפון ותוכן הפנייה לא ניתן לשלוח את
          הטופס, אבל תמיד אפשר להתקשר אלינו. בבקשה אל תכתבו בטופס מידע רגיש, כמו פרטי אשראי או סיסמאות.</p>
        <p>כמו בכל אתר, השרת שמאחסן את האתר עשוי לרשום נתונים טכניים על הגלישה, כגון כתובת IP, סוג הדפדפן ומועד
          הכניסה, לצורכי תפעול ואבטחה.</p>
      </TextSection>

      <TextSection id="purpose" title="למה המידע משמש">
        <p>כדי לחזור אליכם ולטפל בפנייה: הדגמה, הצעת מחיר, תמיכה או כל נושא אחר שכתבתם עליו.</p>
      </TextSection>

      <TextSection id="sharing" title="למי המידע נמסר">
        <ul class="bullets">
          <li><strong>EmailJS:</strong> שירות חיצוני שמעביר את תוכן הטופס לתיבת האימייל שלנו. המידע עובר דרך שרתים בארצות
            הברית. פרטים נוספים ב<a href="https://www.emailjs.com/legal/privacy-policy/" lang="en" dir="ltr">EmailJS
              Privacy Policy</a> (באנגלית).</li>
          <li><strong>ספקי האחסון והאימייל שלנו,</strong> ככל שנדרש להפעלת האתר ולקבלת הפניות.</li>
          <li><strong>רשויות מוסמכות,</strong> אם החוק יחייב אותנו.</li>
        </ul>
      </TextSection>

      <TextSection id="retention" title="כמה זמן המידע נשמר">
        <p>אנחנו שומרים את הפנייה כל עוד היא נחוצה לטיפול בה, לקשר העסקי איתכם או לעמידה בדרישות החוק. אפשר לבקש מאיתנו
          למחוק אותה קודם לכן.</p>
      </TextSection>

      <TextSection id="rights" title="הזכויות שלכם">
        <p>לפי חוק הגנת הפרטיות, התשמ"א–1981, אתם רשאים לעיין במידע שאנחנו מחזיקים עליכם, ולבקש לתקן או למחוק מידע שאינו
          נכון, שלם, ברור או מעודכן. לשם כך פנו אלינו בטלפון או בטופס. ייתכן שנבקש לוודא את זהותכם לפני שנמסור מידע.</p>
        <p>אם לדעתכם הפרטיות שלכם נפגעה, אפשר לפנות גם לרשות להגנת הפרטיות.</p>
      </TextSection>

      <p class="updated">המדיניות עודכנה ב-{{ legalUpdated }}. אם נשנה אותה, נפרסם כאן את הנוסח החדש.</p>
    </div>
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import TextSection from './base/TextSection.vue'
import ContactWays from './base/ContactWays.vue'
import { businessName, legalUpdated } from '../data/site'

export default {
  name: 'Privacy',
  components: { PageHero, TextSection, ContactWays },
  created() {
    this.businessName = businessName
    this.legalUpdated = legalUpdated
  }
}
</script>

<style scoped>
.updated {
  margin-top: 2.5rem;
  color: var(--text-muted);
}
</style>
