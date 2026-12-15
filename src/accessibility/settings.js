import { reactive, watch } from 'vue'

// התאמות התצוגה שהגולש בוחר בתפריט הנגישות. נשמרות בדפדפן בלבד.
// כל התאמה פעילה מסומנת במאפיין data-a11y-* על <html>, והעיצוב עצמו נמצא ב-styles/accessibility.css.
const STORAGE_KEY = 'accessibility';

export const textSizes = [100, 115, 130, 150];
export const contrasts = ['normal', 'high', 'dark'];

const defaults = {
    textSize: 100,
    contrast: 'normal',
    grayscale: false,
    spacing: false,
    plainFont: false,
    links: false,
    noMotion: false,
    bigCursor: false
};

const isValid = {
    textSize: value => textSizes.includes(value),
    contrast: value => contrasts.includes(value)
};

// גישה ל-localStorage זורקת שגיאה כשהאחסון חסום בדפדפן. במקרה כזה ההתאמות פועלות עד סגירת העמוד.
function load() {
    const settings = { ...defaults };
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        Object.keys(defaults).forEach(key => {
            const valid = isValid[key] || (value => typeof value === 'boolean');
            if (valid(saved[key])) settings[key] = saved[key];
        });
    } catch {
        // נשארים עם ברירות המחדל
    }
    return settings;
}

function save() {
    try {
        if (isDefault()) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
        // אין אחסון זמין
    }
}

function apply() {
    const root = document.documentElement;
    const enlarged = settings.textSize !== 100;

    root.style.fontSize = enlarged ? settings.textSize + '%' : '';
    root.toggleAttribute('data-a11y-large', enlarged);
    root.toggleAttribute('data-a11y-grayscale', settings.grayscale);
    root.toggleAttribute('data-a11y-spacing', settings.spacing);
    root.toggleAttribute('data-a11y-plain-font', settings.plainFont);
    root.toggleAttribute('data-a11y-links', settings.links);
    root.toggleAttribute('data-a11y-no-motion', settings.noMotion);
    root.toggleAttribute('data-a11y-big-cursor', settings.bigCursor);

    if (settings.contrast === 'normal') root.removeAttribute('data-a11y-contrast');
    else root.setAttribute('data-a11y-contrast', settings.contrast);
}

export const settings = reactive(load());

export function isDefault() {
    return Object.keys(defaults).every(key => settings[key] === defaults[key]);
}

export function reset() {
    Object.assign(settings, defaults);
}

// בקשה לפחות תנועה: מהתפריט באתר או מהגדרות המכשיר
export function motionReduced() {
    return settings.noMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// נקראת פעם אחת לפני הצגת האתר, כדי שהעמוד ייפתח כבר עם ההתאמות
export function initAccessibility() {
    apply();
    watch(settings, () => {
        apply();
        save();
    });
}
