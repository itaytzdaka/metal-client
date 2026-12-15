import { nextTick } from 'vue';
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router';

import { smoothScroll, stopScroll } from './smoothScroll';
import Home from '../components/Home';
import Metal from '../components/Metal';
import Rent from '../components/Rent';
import Netz from '../components/Netz';
import Specs from '../components/Specs';
import Downloads from '../components/Downloads';
import Motors from '../components/Motors';
import EndYear from '../components/EndYear';
import Multicat from '../components/Multicat';
import Sitemap from '../components/Sitemap';
import Accessibility from '../components/Accessibility';
import Privacy from '../components/Privacy';

const SITE_NAME = 'מיטל מחשבים';

// meta.title מופיע בלשונית הדפדפן, לפני שם האתר
const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        alias: '/ppage1.htm'
    },
    {
        path: '/metal',
        name: 'Metal',
        component: Metal,
        meta: { title: 'מיטל למוסכים' }
    },
    {
        path: '/rent',
        name: 'Rent',
        component: Rent,
        meta: { title: 'מיטל Rent' }
    },
    {
        path: '/netz',
        name: 'Netz',
        component: Netz,
        meta: { title: 'מיטל Netz' }
    },
    {
        path: '/motors',
        name: 'Motors',
        component: Motors,
        meta: { title: 'מיטל טרייד' }
    },
    {
        path: '/specs',
        name: 'Specs',
        component: Specs,
        meta: { title: 'מפרט טכני' }
    },
    {
        // הטופס נמצא בדף הבית. הכתובת נשמרת עבור קישורים ישנים
        path: '/contact',
        redirect: { path: '/', hash: '#contact' }
    },
    {
        path: '/form14.htm',
        name: 'Downloads',
        component: Downloads,
        meta: { title: 'הורדות ועדכונים' }
    },
    {
        path: '/end-year',
        name: 'EndYear',
        component: EndYear,
        meta: { title: 'סוף שנה' }
    },
    {
        path: '/multicat',
        name: 'Multicat',
        component: Multicat,
        meta: { title: 'מדריך ממשק מר"מ' }
    },
    {
        path: '/sitemap',
        name: 'Sitemap',
        component: Sitemap,
        meta: { title: 'מפת אתר' }
    },
    {
        path: '/accessibility',
        name: 'Accessibility',
        component: Accessibility,
        meta: { title: 'הצהרת נגישות' }
    },
    {
        path: '/privacy',
        name: 'Privacy',
        component: Privacy,
        meta: { title: 'מדיניות פרטיות' }
    },
];

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        stopScroll();
        const samePage = to.path === from.path && from !== START_LOCATION;

        if (savedPosition) {
            if (!samePage) return savedPosition;
            smoothScroll(() => savedPosition.top);
            return false;
        }

        const section = to.hash && document.getElementById(to.hash.slice(1));
        if (!section) return { top: 0 };
        if (from === START_LOCATION) return { el: section };

        // מעמוד אחר: מתחילים מראש העמוד החדש וגוללים ממנו למקטע
        if (!samePage) window.scrollTo(0, 0);
        smoothScroll(() => section.getBoundingClientRect().top + window.scrollY);
        return false;
    },
});

// מעבר עמוד ב-SPA לא מוכרז לקוראי מסך. מעדכנים את כותרת הדפדפן
// ומעבירים פוקוס לכותרת העמוד, או למקטע שאליו קפצו.
router.afterEach(async (to, from) => {
    document.title = to.meta.title ? `${to.meta.title} | ${SITE_NAME}` : SITE_NAME;

    if (from === START_LOCATION) return;

    await nextTick();
    const target = to.hash
        ? document.getElementById(to.hash.slice(1))
        : to.path !== from.path && document.querySelector('h1');
    if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
    }
});

export default router;
