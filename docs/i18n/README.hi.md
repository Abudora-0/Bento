<div align="center">

<img src="../logo.svg" alt="Bento" width="260">

# Bento

आप जो कुछ भी सहेजते हैं, उसकी एक contact sheet।

[English](../../README.md) · [اردو](README.ur.md) · हिन्दी · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [Français](README.fr.md) · [العربية](README.ar.md)

</div>

> यह संक्षिप्त अनुवाद है। पूरी जानकारी [अंग्रेज़ी README](../../README.md) में है।

## यह क्या है

Bento एक self hosted बुकमार्क मैनेजर है, जिसके दो हिस्से हैं: एक ब्राउज़र एक्सटेंशन जो खुले टैब को capture करता है, और एक वेबसाइट जो आपके सभी captures को contact sheet की तरह दिखाती है।

हर सहेजा गया पेज एक क्रमांक वाला फ़्रेम बनता है, जिसमें पेज के ऊपरी हिस्से (headline) की तस्वीर और उसके नीचे शीर्षक, फ़ोल्डर और तारीख़ होती है। हर खाते की शीट अलग है, कोई दूसरा उसे नहीं देख सकता।

![Bento की शीट: सहेजे गए पेज क्रमांक वाले फ़्रेम में](../sheet.png)

## आज़माकर देखें

लाइव वेबसाइट: **[bentto.vercel.app](https://bentto.vercel.app)**। खाता बनाने के लिए यह invite code इस्तेमाल करें:

```
f1c0485e0e3a
```

## एक्सटेंशन इंस्टॉल करना

[Releases](https://github.com/Abudora-0/Bento/releases/latest) से नवीनतम zip डाउनलोड करें, फिर:

1. फ़ाइल को unzip करें।
2. `chrome://extensions` या `edge://extensions` खोलें।
3. **Developer mode** चालू करें, **Load unpacked** चुनें और unzip किया हुआ फ़ोल्डर चुनें।
4. popup खोलकर अपनी साइट का पता और extension token डालें। token साइट के **Settings** में मिलता है।

यह Chrome, Edge, Brave, Arc, Vivaldi और Opera में चलता है। Firefox के लिए अभी उपलब्ध नहीं है।

## विशेषताएँ

- एक क्लिक में पेज का शीर्षक, लिंक, आइकन और ऊपरी हिस्से की तस्वीर सहेजें
- `Ctrl+Shift+S` से popup खोले बिना तुरंत capture
- लिंक हाथ से जोड़ें, या अपने ब्राउज़र के बुकमार्क import करें
- फ़्रेम खींचकर अपनी पसंद से सजाएँ, चार अलग layouts
- फ़ोल्डर, tags, star और खोज
- ईमेल या username से sign in, और अपने आप बंद होने वाला lock

## कीबोर्ड शॉर्टकट

| कुंजी | काम |
| --- | --- |
| `/` | खोज |
| `Ctrl+K` | कमांड पैलेट |
| `Arrows` | फ़्रेम के बीच चलना |
| `Space` | फ़्रेम को बड़ा करके देखना |
| `Enter` | पेज खोलना |
| `s` | star लगाना या हटाना |
| `x` | फ़्रेम चुनना |

## अपना Bento चलाना

Node 22.18 या नया और एक मुफ़्त [Turso](https://turso.tech) खाता चाहिए।

```bash
cd website
npm install
cp .env.example .env.local
# .env.local
npm run db:push
npm run dev
```

`.env.local` में ये मान भरें:

| | |
| --- | --- |
| `BENTO_SECRET` | session cookie पर हस्ताक्षर की कुंजी। `openssl rand -hex 32` से बनाएँ |
| `TURSO_DATABASE_URL` | आपके Turso डेटाबेस का पता |
| `TURSO_AUTH_TOKEN` | डेटाबेस का token |
| `BENTO_INVITE_CODE` | वैकल्पिक। सेट करने पर signup के समय यह कोड माँगा जाएगा |

Vercel पर deploy करते समय **Root Directory** को `website` रखें, एक **Blob** store जोड़ें (तस्वीरें इसी में रहती हैं) और ऊपर वाले variables डालें।

## निजता

- Bento का कोई केंद्रीय सर्वर नहीं है। एक्सटेंशन सिर्फ़ उसी पते से बात करता है जो आप देते हैं।
- पेज का शीर्षक, लिंक, आइकन और तस्वीर तभी ली जाती है जब आप popup खोलें या शॉर्टकट दबाएँ। popup से तब तक कुछ नहीं भेजा जाता जब तक आप Capture न दबाएँ।
- अनुमतियाँ: `activeTab`, `scripting`, `tabs` और `storage`। कोई host permission नहीं।
- अगर आप किसी और का Bento इस्तेमाल करते हैं, तो वह व्यक्ति डेटाबेस पढ़ सकता है।

## लाइसेंस

© 2026 Muhammad Abdullah. सर्वाधिकार सुरक्षित। आप कोड पढ़ सकते हैं और अपने निजी इस्तेमाल के लिए चला सकते हैं। इसे प्रकाशित करने या बेचने के लिए लिखित अनुमति ज़रूरी है। देखें [LICENSE](../../LICENSE)।
