import { motionReduced } from '../accessibility/settings'

// הגלילה החלקה המובנית בדפדפן מסתיימת תוך כ-0.7 שניות בכל מרחק, ובעמוד ארוך היא נראית כמו קפיצה.
// כאן הזמן גדל עם המרחק, והתנועה מאיצה ומאטה בהדרגה.
const MIN_MS = 900;
const MAX_MS = 1800;
const MS_PER_PIXEL = 0.5;

const USER_INPUT = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

const ease = t => (1 - Math.cos(Math.PI * t)) / 2;

let cancel = () => {};

// getTop מחושב מחדש בכל פריים, כדי להגיע למקום הנכון גם אם תמונות נטענות תוך כדי הגלילה
export function smoothScroll(getTop) {
    cancel();

    const target = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        return Math.max(0, Math.min(getTop(), max));
    };

    if (motionReduced()) {
        window.scrollTo(0, target());
        return;
    }

    const from = window.scrollY;
    const distance = Math.abs(target() - from);
    if (distance < 1) return;

    const duration = Math.min(MAX_MS, Math.max(MIN_MS, distance * MS_PER_PIXEL));
    const start = performance.now();
    let frame;

    // גלילה, נגיעה או הקשה של המשתמש עוצרות את האנימציה ומחזירות לו את השליטה
    cancel = () => {
        cancelAnimationFrame(frame);
        USER_INPUT.forEach(type => window.removeEventListener(type, cancel));
        cancel = () => {};
    };
    USER_INPUT.forEach(type => window.addEventListener(type, cancel, { passive: true }));

    const step = now => {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        window.scrollTo(0, from + (target() - from) * ease(progress));
        if (progress < 1) frame = requestAnimationFrame(step);
        else cancel();
    };
    frame = requestAnimationFrame(step);
}

export function stopScroll() {
    cancel();
}
