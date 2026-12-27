# Dev Assistant Bot

Ikki tilli (**O‘zbekcha / English**) Telegram bot — **Jumanazarov O‘rolboy** (Full-Stack Web Developer) uchun portfolioni ko‘rsatish, xizmatlar haqida ma’lumot berish va mijozlardan kelgan murojaatlarni adminga yuborib, **Reply** orqali to‘g‘ridan-to‘g‘ri javob qaytarish vazifasini bajaradi.

## Asosiy imkoniyatlar

- **Ikki tilli interfeys:** Asosiy menyu, sozlamalar va javoblar O‘zbekcha hamda Inglizcha tillarda ishlaydi.
- **Profil va texnologiyalar (`Men haqimda`):** Ism, yo‘nalish, texnologiyalar steki, GitHub va email ma’lumotlari.
- **Loyihalar va portfolio:** Tayyor veb-ilovalar ro‘yxati va tezkor havolalar:
  - Restaurants (`https://restaurants-seven-zeta.vercel.app/`)
  - Toifa (`https://toifa.vercel.app/`)
  - SpeakBridge AI (`https://speakbridge-ai-mu.vercel.app/`)
- **Xizmatlar bo‘limi:** Veb-saytlar, Full-Stack ilovalar, onlayn do‘konlar va Telegram botlar bo‘yicha yo‘nalishlar.
- **Bosqichma-bosqich murojaat formasi:** Ism → Xizmat turi → Loyiha tavsifi ketma-ketligida so‘rov yig‘ish va bekor qilish imkoni.
- **Admin Reply (yashirin bog‘lash):** Murojaat adminga yuborilganda `message_id` xotiradagi `messageToUserMap` orqali mijoz ID’siga bog‘lanadi; admin xabarga **Reply** qilsa, javob mijozga yetib boradi.

## Texnologiyalar steki

- **Runtime:** Node.js
- **Bot framework:** Telegraf.js
- **Konfiguratsiya:** `dotenv`
- **Holat va xarita (hozircha RAM’da):** `userSessions` (`Map`), `messageToUserMap` (`Map`)

## Loyiha tuzilmasi

```text
dev-assistant-bot/
├── .env
├── package.json
└── src/
    ├── bot.js
    ├── config/
    │   └── config.js
    ├── handlers/
    │   ├── start.js
    │   ├── about.js
    │   ├── projects.js
    │   ├── services.js
    │   └── contact.js
    ├── keyboards/
    │   └── mainKeyboard.js
    └── services/
        └── telegramService.js