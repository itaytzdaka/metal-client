<template>
  <section id="contact" class="section section--alt" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="details">
        <SectionHeading id="contact-title" lead="הדגמה, הצעת מחיר או תמיכה למשתמשים קיימים.">נדבר?</SectionHeading>
        <ul>
          <li v-for="phone in phones" :key="phone.href">
            <a :href="phone.href"><bdi dir="ltr" class="nowrap">{{ phone.display }}</bdi></a>
          </li>
        </ul>
      </div>

      <form ref="form" novalidate @submit.prevent="sendEmail">
        <div v-for="field in fields" :key="field.name" class="field" :class="{ wide: field.wide }">
          <label :for="'contact-' + field.name">
            {{ field.label }} <span v-if="field.optional" class="optional">(לא חובה)</span>
          </label>
          <component :is="field.multiline ? 'textarea' : 'input'" :id="'contact-' + field.name" :name="field.name"
            :value="values[field.name]" :type="field.type" :autocomplete="field.autocomplete"
            :rows="field.multiline ? 3 : null" :maxlength="field.max" :dir="field.dir" :required="!field.optional"
            :aria-invalid="errors[field.name] ? 'true' : null"
            :aria-describedby="errors[field.name] ? 'contact-' + field.name + '-error' : null"
            @input="update(field.name, $event.target.value)" />
          <p v-if="errors[field.name]" :id="'contact-' + field.name + '-error'" class="error">
            <BaseIcon name="warning" :size="18" :stroke="2" />{{ errors[field.name] }}
          </p>
        </div>

        <!-- תבנית המייל ב-EmailJS מצפה גם לשם משפחה. השם המלא נשלח ב-firstName -->
        <input type="hidden" name="lastName" value="">

        <!-- חוק הגנת הפרטיות (סעיף 11) דורש הודעה כזו ליד כל בקשה לפרטים אישיים -->
        <p class="privacy">מסירת הפרטים היא מרצונכם ולא חובה לפי חוק. נשתמש בהם כדי לחזור אליכם ולטפל בפנייה, והם יועברו
          אלינו דרך שירות המיילים EmailJS. למידע על הזכות לעיין בפרטים ולתקן אותם: <router-link to="/privacy">מדיניות
            הפרטיות</router-link>.</p>

        <div class="submit">
          <button type="submit" class="btn btn--primary" :aria-disabled="sending">
            {{ sending ? 'שולח…' : 'שליחה' }}
          </button>

          <!-- האזור קיים תמיד, גם כשהוא ריק, כדי שקוראי מסך יכריזו על ההודעה שתופיע בו -->
          <div role="status" class="status" :class="status">
            <p v-if="status === 'sent'">
              <BaseIcon name="check" :size="20" :stroke="2.5" />ההודעה נשלחה. נחזור אליכם בהקדם.
            </p>
            <p v-else-if="status === 'failed'">
              <BaseIcon name="warning" :size="20" :stroke="2" />
              <span>ההודעה לא נשלחה. נסו שוב, או התקשרו אלינו:
                <a :href="phones[0].href"><bdi dir="ltr" class="nowrap">{{ phones[0].display }}</bdi></a></span>
            </p>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import emailjs from 'emailjs-com'
import SectionHeading from './base/SectionHeading.vue'
import BaseIcon from './base/BaseIcon.vue'
import { phones } from '../data/site'

const emptyValues = () => ({ firstName: '', phone: '', email: '', message: '' })

export default {
  name: 'Contact',
  components: { SectionHeading, BaseIcon },
  data() {
    return {
      values: emptyValues(),
      errors: emptyValues(),
      sending: false,
      // '' | 'sent' | 'failed'
      status: ''
    }
  },
  created() {
    this.phones = phones
    // השמות (name) הם המשתנים בתבנית המייל ב-EmailJS. אין לשנות אותם בלי לעדכן את התבנית
    this.fields = [
      { name: 'firstName', label: 'שם מלא', type: 'text', autocomplete: 'name', max: 60 },
      { name: 'phone', label: 'טלפון', type: 'tel', autocomplete: 'tel', max: 20, dir: 'ltr' },
      { name: 'email', label: 'אימייל', type: 'email', autocomplete: 'email', max: 100, dir: 'ltr', optional: true, wide: true },
      { name: 'message', label: 'במה נוכל לעזור?', max: 1000, multiline: true, wide: true }
    ]
  },
  methods: {
    // v-model לא עובד על <component :is> של אלמנט רגיל, ולכן העדכון ידני
    update(name, value) {
      this.values[name] = value
      this.errors[name] = ''
    },

    async sendEmail() {
      if (this.sending) return

      this.status = ''
      if (!this.validate()) return

      this.sending = true
      try {
        await emailjs.sendForm('service_uvwy2jp', 'template_zpwpnpo', this.$refs.form, 'Kbv6svu_53GSgKW4w')
        this.values = emptyValues()
        this.status = 'sent'
      } catch (error) {
        console.error('contact form', error)
        this.status = 'failed'
      } finally {
        this.sending = false
      }
    },

    // ממלא את errors, ומעביר פוקוס לשדה השגוי הראשון
    validate() {
      const [firstName, phone, email, message] = ['firstName', 'phone', 'email', 'message']
        .map((name) => this.values[name].trim())

      this.errors = {
        firstName: firstName ? '' : 'נא למלא שם.',
        phone: !phone
          ? 'נא למלא מספר טלפון.'
          : /^[\d\s()+-]{9,}$/.test(phone) ? '' : 'מספר הטלפון לא תקין. לדוגמה: 050-1234567.',
        email: !email || /^\S+@\S+\.\S+$/.test(email) ? '' : 'כתובת האימייל לא תקינה. לדוגמה: name@example.com.',
        message: message ? '' : 'נא לכתוב במה נוכל לעזור.'
      }

      const invalid = this.fields.find((field) => this.errors[field.name])
      if (invalid) document.getElementById('contact-' + invalid.name).focus()
      return !invalid
    }
  }
}
</script>

<style scoped>
.wrap {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 4fr);
  gap: 3rem;
}

.details a {
  display: inline-block;
  padding-block: 0.375rem;
  font-size: 1.375rem;
  font-weight: 700;
  text-decoration: none;
}

form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.75rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.wide,
.privacy,
.submit {
  grid-column: 1 / -1;
}

.privacy {
  color: var(--text-muted);
  font-size: 0.9375rem;
}

label {
  font-size: 0.9375rem;
  font-weight: 500;
}

.optional {
  color: var(--text-muted);
  font-weight: 400;
}

input,
textarea {
  width: 100%;
  min-height: 3rem;
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--line-input);
  border-radius: 8px;
  background: #fff;
}

/* ספרות וכתובות נכתבות משמאל לימין, אבל מיושרות לימין כמו שאר הטופס */
input[dir='ltr'] {
  text-align: right;
}

textarea {
  resize: vertical;
}

[aria-invalid] {
  border-color: #b3261e;
  box-shadow: 0 0 0 1px #b3261e;
}

.error,
.status p {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.error {
  color: #b3261e;
  font-size: 0.9375rem;
}

.submit .btn {
  width: 100%;
}

.status p {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-weight: 500;
}

.sent p {
  background: #e7f4ec;
  color: #14532d;
}

.failed p {
  background: #fdecea;
  color: #8c1d18;
}

.failed a {
  color: inherit;
}

@media (max-width: 1023px) {
  .wrap {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}

@media (max-width: 599px) {
  form {
    grid-template-columns: minmax(0, 1fr);
    padding: 1.25rem;
  }
}
</style>
