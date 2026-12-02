# באגט ניר – טבריה

אתר נחיתה סטטי בעברית (RTL): HTML, CSS ו-JavaScript בלבד.

## תצוגה מקומית

```bash
cd "/Users/israeltesler/.cursor/באגט ניר"
python3 -m http.server 8080
```

פתח: `http://localhost:8080`  
אפשר גם לפתוח ישירות את `index.html` בדפדפן.

## מה כבר מוגדר

- עיצוב שחור וזהב, מובייל קודם + סרגל פעולות תחתון
- **הרכבת הזמנה מהירה** בסעיף `#menu` בדף הבית (`order-builder.js` → WhatsApp)
- **תפריט ומחירים** בדף נפרד `menu-prices.html` (לוח קטגוריות עם סינון)
- כשרות מהדרין (ללא מספר תעודה)
- שעות: א'–ה' 10:30–01:00 (למחרת), שישי — שעות קצרות (placeholder), שבת סגור
- סטטוס פתוח/סגור אוטומטי ב-`assets/js/main.js`
- ביקורות — ציטוטים בלבד
- תמונת לוח התפריט מוצגת בסעיף התפריט
- תמונת Hero אמיתית (`assets/img/hero-food.webp`)
- לוגו שקוף שחולץ מהצילום, ללא רקע (`assets/img/logo.png`)

## כתובת (מוגדר)

**אלחדיף 3, טבריה** — ב-Hero, ביצירת קשר, בפוטר, ב-SEO ובקישורי Waze/Google Maps.

## מה עדיין לשלוח / להחליף

| פריט | פעולה |
|------|--------|
| **גלריה** | `assets/img/gallery/01.jpg` … `06.jpg` (אם חסר — נשאר placeholder) |
| **שעות (כולל שישי)** | עדכון `HOURS` ב-`assets/js/main.js` כשתשלח |
| **קישור Wolt** | כרטיס ראשון ב-`#order` |
| **קישור תן ביס** | כרטיס שני ב-`#order` |
| **אינסטגרם / פייסבוק** | `.footer-links` |
| **WhatsApp** | רק אם יש מספר נייד (הקו 04-671-2669 נשאר לחיוג) |
| **דומיין** | החלף `example.com` ב-`sitemap.xml` לפני פרסום |

**לא חובה לפני העלאה:** וואטסאפ, רשתות (אם אין), דומיין (אפשר לבדוק מקומית).

## קבצים

- `index.html` — דף הבית
- `menu.html` — הפניה ל-`index.html#menu` (התפריט משולב בדף הבית)
- `hazmana.html` — הרכבת הזמנה מהירה (שליחה ל-WhatsApp 052-2248288)
- `assets/css/menu-interactive.css`, `assets/js/menu-filter.js` — תפריט אינטראקטיבי (Tailwind) בסעיף `#menu`
- `assets/css/style.css` — עיצוב
- `assets/js/main.js` — תפריט, שעות, סטטוס
- `assets/img/menu-board.png` — צילום לוח התפריט (מקור המחירים)
- `robots.txt`, `sitemap.xml` — stubs לפרסום

## עדכון מחירים

ערוך את המערך `MENU_ITEMS` ו-`EXTRAS` ב-`assets/js/main.js` רק לאחר צילום/אישור לוח תפריט מעודכן.
