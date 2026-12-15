<template>
  <div>
    <PageHero title="הצהרת נגישות" text="אנחנו רוצים שכל אחד ואחת יוכלו להשתמש באתר בנוחות ובאופן עצמאי." />

    <div class="wrap section">
      <TextSection id="standard" title="רמת הנגישות באתר">
        <p>האתר הותאם לדרישות התקן הישראלי ת"י 5568 ברמה AA, המבוסס על הנחיות הנגישות הבינלאומיות WCAG, ולפי תקנות
          שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג–2013.</p>
      </TextSection>

      <TextSection id="adjustments" title="מה עשינו">
        <ul class="bullets">
          <li><strong>תפריט נגישות:</strong> בכל עמוד יש כפתור קבוע בפינה השמאלית התחתונה, שפותח תפריט להתאמת התצוגה.</li>
          <li><strong>מקלדת:</strong> אפשר להגיע לכל הקישורים, הכפתורים והשדות בעזרת המקלדת, והמיקום הנוכחי מסומן במסגרת
            בולטת. בתחילת כל עמוד יש קישור "דילוג לתוכן".</li>
          <li><strong>קוראי מסך:</strong> לכל עמוד יש כותרת משלו, התוכן מחולק לכותרות ולאזורים, ולתמונות יש תיאור בטקסט.</li>
          <li><strong>טפסים:</strong> לכל שדה יש תווית קבועה. שגיאה מוסברת במילים ליד השדה, ולא רק בצבע.</li>
          <li><strong>תצוגה:</strong> הטקסט בניגודיות מתאימה, והעמודים מתאימים את עצמם למחשב, לטאבלט ולטלפון ולהגדלת
            התצוגה בדפדפן.</li>
          <li><strong>תנועה:</strong> אפשר לעצור את תנועת הלוגואים בדף הבית בלחיצה על כפתור. אם הגדרתם במכשיר "הפחתת
            תנועה", האתר מוצג בלי אנימציות.</li>
        </ul>
      </TextSection>

      <TextSection id="tips" title="איך להתאים את התצוגה">
        <p>בתפריט הנגישות אפשר להגדיל את הטקסט, לשנות את ניגודיות הצבעים או לעבור לגווני אפור, לרווח את הטקסט, לבחור
          גופן פשוט, להדגיש קישורים, לעצור תנועה ולהגדיל את סמן העכבר. הבחירה נשמרת בדפדפן לביקור הבא, ואפשר לבטל אותה
          בלחיצה על "איפוס ההגדרות".</p>
        <p>אפשר להיעזר גם במקלדת:</p>
        <ul class="bullets">
          <li>להגדלה: <kbd dir="ltr">Ctrl</kbd> ו-<kbd dir="ltr">+</kbd>. להקטנה: <kbd dir="ltr">Ctrl</kbd> ו-<kbd
              dir="ltr">-</kbd>. במחשב Mac משתמשים ב-<kbd dir="ltr">Cmd</kbd> במקום <kbd dir="ltr">Ctrl</kbd>.</li>
          <li>למעבר בין קישורים ושדות: <kbd dir="ltr">Tab</kbd>. לחזרה אחורה: <kbd dir="ltr">Shift</kbd> ו-<kbd
              dir="ltr">Tab</kbd>.</li>
          <li>להפעלת קישור או כפתור: <kbd dir="ltr">Enter</kbd>. לסגירת תפריט פתוח: <kbd dir="ltr">Esc</kbd>.</li>
        </ul>
      </TextSection>

      <TextSection id="limits" title="מה עדיין מוגבל">
        <ul class="bullets">
          <li>חלק מהעמודים כוללים צילומי מסך מהתוכנה. לכל צילום יש תיאור, אבל הוא לא מפרט כל נתון שמופיע בתמונה.</li>
          <li>ההצהרה מתייחסת לאתר בלבד, ולא לתוכנות שלנו ולקבצים שמורידים ממנו.</li>
        </ul>
        <p>אם אתם צריכים מידע שלא נגיש לכם, התקשרו אלינו ונמסור אותו בדרך שנוחה לכם.</p>
      </TextSection>

      <TextSection id="service" title="קבלת שירות">
        <p>אין קבלת קהל במשרדנו. אפשר לקבל שירות ומידע בטלפון או בפנייה דרך האתר.</p>
      </TextSection>

      <TextSection id="report" title="נתקלתם בבעיה?">
        <p>נשמח לדעת ולתקן. אפשר לפנות אלינו:</p>
        <ContactWays />
        <p>כדי שנוכל לטפל בזה מהר, כתבו לנו באיזה עמוד נתקלתם בבעיה, מה ניסיתם לעשות, ובאיזה דפדפן או טכנולוגיה מסייעת
          אתם משתמשים.</p>
      </TextSection>

      <p class="updated">ההצהרה עודכנה ב-{{ legalUpdated }}.</p>
    </div>
  </div>
</template>

<script>
import PageHero from './base/PageHero.vue'
import TextSection from './base/TextSection.vue'
import ContactWays from './base/ContactWays.vue'
import { legalUpdated } from '../data/site'

export default {
  name: 'Accessibility',
  components: { PageHero, TextSection, ContactWays },
  created() {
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
