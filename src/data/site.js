export const phones = [
  { display: '03-5595936', href: 'tel:035595936' },
  { display: '03-5590294', href: 'tel:035590294' },
];

// שנת המס שאליה עוברים. משמשת את עמודי "סוף שנה" ו"הורדות".
// בעדכון שנתי: לשנות כאן, להעלות public/downloads/<שנה>.zip,
// ולהחליף את צילום המסך ב-EndYear.vue.
export const taxYear = 2027;

export const mainNav = [
  { to: '/specs', label: 'מפרט טכני' },
  { to: '/form14.htm', label: 'הורדות ועדכונים' },
  { to: '/end-year', label: 'סוף שנה' },
];

// TODO לפני העלייה לאוויר: להשלים את השם הרשום ומספר ח.פ. או עוסק מורשה.
// חוק הגנת הפרטיות (סעיף 11) דורש לציין את שם בעל השליטה במידע. מוצג במדיניות הפרטיות.
export const businessName = 'מיטל מחשבים';

// לעדכן בכל שינוי בהצהרת הנגישות או במדיניות הפרטיות
export const legalUpdated = '15 בדצמבר 2026';

export const legalNav = [
  { to: '/accessibility', label: 'הצהרת נגישות' },
  { to: '/privacy', label: 'מדיניות פרטיות' },
];
