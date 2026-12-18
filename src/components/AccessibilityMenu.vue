<template>
  <div class="a11y" @keydown.esc="close">
    <button ref="toggle" type="button" class="open" aria-controls="a11y-panel" :aria-expanded="open"
      aria-label="תפריט נגישות" @click="open = !open">
      <BaseIcon name="accessibility" :size="30" :stroke="2" />
    </button>

    <section v-show="open" id="a11y-panel" class="panel" aria-labelledby="a11y-title">
      <div class="head">
        <h2 id="a11y-title">התאמות נגישות</h2>
        <button type="button" class="icon-btn" aria-label="סגירת תפריט הנגישות" @click="close">
          <BaseIcon name="close" :size="20" :stroke="2" />
        </button>
      </div>

      <div class="row" role="group" aria-labelledby="a11y-size">
        <span id="a11y-size" class="label">גודל טקסט</span>
        <div class="stepper">
          <!-- aria-disabled ולא disabled, כדי שהפוקוס לא ילך לאיבוד כשמגיעים לקצה -->
          <button type="button" class="icon-btn" aria-label="הקטנת הטקסט" :aria-disabled="sizeIndex === 0"
            @click="resize(-1)">
            <BaseIcon name="minus" :size="20" :stroke="2.5" />
          </button>
          <output aria-live="polite"><bdi dir="ltr">{{ settings.textSize }}%</bdi></output>
          <button type="button" class="icon-btn" aria-label="הגדלת הטקסט"
            :aria-disabled="sizeIndex === textSizes.length - 1" @click="resize(1)">
            <BaseIcon name="plus" :size="20" :stroke="2.5" />
          </button>
        </div>
      </div>

      <fieldset>
        <legend class="label">ניגודיות צבעים</legend>
        <div class="contrasts">
          <label v-for="option in contrastOptions" :key="option.value"
            :class="{ selected: settings.contrast === option.value }">
            <input v-model="settings.contrast" type="radio" name="a11y-contrast" :value="option.value">
            {{ option.label }}
          </label>
        </div>
      </fieldset>

      <ul>
        <li v-for="option in toggles" :key="option.key" :class="{ 'mouse-only': option.mouseOnly }">
          <button type="button" class="switch" :aria-pressed="settings[option.key]"
            @click="settings[option.key] = !settings[option.key]">
            {{ option.label }}
            <span class="box" aria-hidden="true">
              <BaseIcon v-if="settings[option.key]" name="check" :size="18" :stroke="3" />
            </span>
          </button>
        </li>
      </ul>

      <div class="foot">
        <button type="button" class="reset" :aria-disabled="isDefault()" @click="reset">איפוס ההגדרות</button>
        <router-link to="/accessibility" @click="open = false">הצהרת נגישות</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import BaseIcon from './base/BaseIcon.vue'
import { settings, textSizes, isDefault, reset } from '../accessibility/settings'

export default {
  name: 'AccessibilityMenu',
  components: { BaseIcon },
  data() {
    return {
      open: false,
      settings
    }
  },
  computed: {
    sizeIndex() {
      return textSizes.indexOf(this.settings.textSize)
    }
  },
  created() {
    this.textSizes = textSizes
    this.contrastOptions = [
      { value: 'normal', label: 'רגילה' },
      { value: 'high', label: 'גבוהה' },
      { value: 'dark', label: 'רקע כהה' }
    ]
    this.toggles = [
      { key: 'links', label: 'הדגשת קישורים' },
      { key: 'spacing', label: 'ריווח טקסט' },
      { key: 'plainFont', label: 'גופן פשוט' },
      { key: 'grayscale', label: 'גווני אפור' },
      { key: 'noMotion', label: 'עצירת תנועה' },
      { key: 'bigCursor', label: 'סמן עכבר גדול', mouseOnly: true }
    ]
  },
  methods: {
    isDefault,
    reset,
    resize(step) {
      const size = textSizes[this.sizeIndex + step]
      if (size) this.settings.textSize = size
    },
    close() {
      if (this.open) {
        this.open = false
        this.$refs.toggle.focus()
      }
    }
  }
}
</script>

<style scoped>
/* גודל בפיקסלים, כדי שהכפתור לא יגדל עם הטקסט ויסתיר יותר תוכן */
.open {
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 2px solid #fff;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 4px 16px rgba(30, 42, 82, 0.35);
  color: #fff;
  cursor: pointer;
  transition: background-color 0.18s ease-out;
}

.open:hover {
  background: var(--purple);
}

/* הכפתור צף מעל רקע בהיר וגם מעל רקע כהה, ולכן המסגרת כפולה */
.open:focus-visible {
  outline-color: var(--focus);
  box-shadow: 0 0 0 8px #fff;
}

.panel {
  position: fixed;
  bottom: calc(56px + 1.75rem);
  left: 1rem;
  z-index: 30;
  width: min(21rem, calc(100vw - 2rem));
  max-height: calc(100vh - 56px - 2.75rem);
  max-height: calc(100dvh - 56px - 2.75rem);
  padding: 1.125rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--line-blue);
  border-radius: 16px;
  background: var(--surface);
  box-shadow: 0 12px 40px rgba(30, 42, 82, 0.28);
}

.head,
.row,
.foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

/* כפתור הסגירה נשאר ליד הכותרת גם בטקסט מוגדל */
.head {
  flex-wrap: nowrap;
}

h2 {
  font-size: 1.25rem;
}

.label {
  font-weight: 700;
  color: var(--navy);
}

.row {
  margin-top: 0.875rem;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid var(--line-input);
  border-radius: 10px;
  background: var(--surface);
  color: var(--navy);
  cursor: pointer;
}

.stepper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

output {
  min-width: 3.25rem;
  font-weight: 700;
  text-align: center;
}

[aria-disabled='true'] {
  opacity: 0.45;
  cursor: default;
}

fieldset {
  min-width: 0;
  margin: 1rem 0 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 0.375rem;
  padding: 0;
}

.contrasts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.contrasts label {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  padding: 0.375rem 0.5rem;
  border: 1px solid var(--line-input);
  border-radius: 10px;
  cursor: pointer;
}

.contrasts label.selected {
  border-color: var(--blue);
  background: var(--surface-alt);
  font-weight: 700;
}

.contrasts input {
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;
  accent-color: var(--blue);
}

ul {
  margin-top: 0.875rem;
  border-top: 1px solid var(--line);
}

li {
  border-bottom: 1px solid var(--line);
}

.switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.375rem 0.25rem;
  border: 0;
  background: none;
  font-weight: 500;
  text-align: start;
  cursor: pointer;
}

.box {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.625rem;
  height: 1.625rem;
  border: 2px solid var(--line-input);
  border-radius: 6px;
  color: #fff;
}

[aria-pressed='true'] .box {
  border-color: var(--blue);
  background: var(--blue);
}

.icon-btn:not([aria-disabled='true']):hover,
.switch:hover,
.contrasts label:hover {
  background: var(--surface-alt);
  color: var(--purple);
}

.foot {
  margin-top: 0.875rem;
}

.foot a {
  padding-block: 0.625rem;
}

.reset {
  min-height: 2.75rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--blue);
  border-radius: 10px;
  background: var(--surface);
  color: var(--blue);
  font-weight: 700;
  cursor: pointer;
}

/* הצבעים הקבועים של הרקע הכהה מבטלים את המסגרת, ולכן הבחירה מסומנת בצהוב */
[data-a11y-contrast='dark'] .contrasts label.selected,
[data-a11y-contrast='dark'] [aria-pressed='true'] .box {
  border-color: #ff0 !important;
}

@media not all and (any-pointer: fine) {
  .mouse-only {
    display: none;
  }
}

@media print {
  .a11y {
    display: none;
  }
}
</style>
