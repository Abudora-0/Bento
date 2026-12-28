<div align="center">

<img src="../logo.svg" alt="Bento" width="260">

# Bento

جو کچھ آپ محفوظ کرتے ہیں، اس کی ایک contact sheet۔

[English](../../README.md) · اردو · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [Français](README.fr.md) · [العربية](README.ar.md)

</div>

<div dir="rtl">

> یہ مختصر ترجمہ ہے۔ پوری تفصیل [انگریزی README](../../README.md) میں ہے۔

## یہ کیا ہے

Bento ایک self hosted بک مارک مینیجر ہے جس کے دو حصے ہیں: ایک براؤزر ایکسٹینشن جو کھلے ہوئے ٹیب کو capture کرتی ہے، اور ایک ویب سائٹ جو آپ کے تمام captures کو contact sheet کی صورت میں دکھاتی ہے۔

ہر محفوظ صفحہ ایک نمبر والا فریم بنتا ہے جس میں صفحے کے اوپری حصے (headline) کی تصویر، نیچے عنوان، فولڈر اور تاریخ ہوتی ہے۔ ہر اکاؤنٹ کی شیٹ الگ ہے، کوئی دوسرا اسے نہیں دیکھ سکتا۔

![Bento کی شیٹ: محفوظ صفحات نمبر والے فریمز میں](../sheet.png)

## آزما کر دیکھیں

لائیو ویب سائٹ: **[bentto.vercel.app](https://bentto.vercel.app)**۔ اکاؤنٹ بنانے کے لیے یہ invite code استعمال کریں:

</div>

```
f1c0485e0e3a
```

<div dir="rtl">

## ایکسٹینشن انسٹال کرنا

[Releases](https://github.com/Abudora-0/Bento/releases/latest) سے تازہ zip ڈاؤن لوڈ کریں، پھر:

1. فائل کو unzip کریں۔
2. `chrome://extensions` یا `edge://extensions` کھولیں۔
3. **Developer mode** آن کریں، **Load unpacked** دبائیں اور unzip شدہ فولڈر منتخب کریں۔
4. popup کھول کر اپنی سائٹ کا پتہ اور extension token ڈالیں۔ token سائٹ کے **Settings** میں ملتا ہے۔

یہ Chrome، Edge، Brave، Arc، Vivaldi اور Opera میں چلتی ہے۔ Firefox کے لیے ابھی دستیاب نہیں۔

## خصوصیات

- ایک کلک میں صفحے کا عنوان، لنک، آئیکن اور اوپری حصے کی تصویر محفوظ
- `Ctrl+Shift+S` سے popup کھولے بغیر فوری capture
- لنک ہاتھ سے شامل کریں، یا اپنے براؤزر کے بک مارکس import کریں
- فریمز کو گھسیٹ کر اپنی مرضی سے ترتیب دیں، چار مختلف layouts
- فولڈرز، tags، star اور تلاش
- ای میل یا username سے sign in، اور خود بند ہونے والا lock

## کی بورڈ شارٹ کٹس

| کلید | کام |
| --- | --- |
| `/` | تلاش |
| `Ctrl+K` | کمانڈ پیلیٹ |
| `Arrows` | فریمز کے درمیان حرکت |
| `Space` | فریم کو بڑا کر کے دیکھنا |
| `Enter` | صفحہ کھولنا |
| `s` | star لگانا یا ہٹانا |
| `x` | فریم منتخب کرنا |

## اپنی Bento چلانا

Node 22.18 یا نیا اور ایک مفت [Turso](https://turso.tech) اکاؤنٹ چاہیے۔

</div>

```bash
cd website
npm install
cp .env.example .env.local
# .env.local
npm run db:push
npm run dev
```

<div dir="rtl">

`.env.local` میں یہ قدریں بھریں:

| | |
| --- | --- |
| `BENTO_SECRET` | session cookie پر دستخط کی کلید۔ `openssl rand -hex 32` سے بنائیں |
| `TURSO_DATABASE_URL` | آپ کے Turso ڈیٹا بیس کا پتہ |
| `TURSO_AUTH_TOKEN` | ڈیٹا بیس کا token |
| `BENTO_INVITE_CODE` | اختیاری۔ مقرر کریں تو signup پر یہ کوڈ مانگا جائے گا |

Vercel پر deploy کرتے وقت **Root Directory** کو `website` رکھیں، ایک **Blob** store جوڑیں (تصاویر اسی میں محفوظ ہوتی ہیں) اور اوپر والے variables شامل کریں۔

## رازداری

- Bento کا کوئی مرکزی سرور نہیں۔ ایکسٹینشن صرف اسی پتے سے بات کرتی ہے جو آپ دیتے ہیں۔
- صفحے کا عنوان، لنک، آئیکن اور تصویر صرف تب لیے جاتے ہیں جب آپ popup کھولیں یا شارٹ کٹ دبائیں۔ popup سے کچھ بھی تب تک نہیں بھیجا جاتا جب تک آپ Capture نہ دبائیں۔
- اجازتیں: `activeTab`، `scripting`، `tabs` اور `storage`۔ کوئی host permission نہیں۔
- اگر آپ کسی اور کی Bento استعمال کرتے ہیں تو وہ شخص ڈیٹا بیس پڑھ سکتا ہے۔

## لائسنس

© 2026 Muhammad Abdullah۔ جملہ حقوق محفوظ ہیں۔ آپ کوڈ پڑھ سکتے ہیں اور اپنے ذاتی استعمال کے لیے چلا سکتے ہیں۔ اسے شائع کرنے یا بیچنے کے لیے تحریری اجازت ضروری ہے۔ دیکھیں [LICENSE](../../LICENSE)۔

</div>
