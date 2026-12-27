const { Markup } = require('telegraf');

const BUTTONS = {
  uz: {
    about: '👨‍💻 Men haqimda',
    projects: '🚀 Loyihalarim',
    services: '🛠 Xizmatlar',
    portfolio: '🌐 Portfolio',
    contact: '📩 Bog‘lanish',
    settings: '⚙️ Sozlamalar',
    cancel: '❌ Bekor qilish',
  },
  en: {
    about: '👨‍💻 About Me',
    projects: '🚀 My Projects',
    services: '🛠 Services',
    portfolio: '🌐 Portfolio',
    contact: '📩 Contact Me',
    settings: '⚙️ Settings',
    cancel: '❌ Cancel',
  },
};

function getButtons(lang = 'uz') {
  return BUTTONS[lang] || BUTTONS.uz;
}

function getMainKeyboard(lang = 'uz') {
  const b = getButtons(lang);
  return Markup.keyboard([
    [b.about, b.projects],
    [b.services, b.portfolio],
    [b.contact, b.settings],
  ]).resize();
}

function getServiceTypeKeyboard(lang = 'uz') {
  const b = getButtons(lang);
  if (lang === 'en') {
    return Markup.keyboard([
      ['Landing Page', 'Corporate Website'],
      ['E-commerce Store', 'Telegram Bot / Web App'],
      [b.cancel],
    ])
      .resize()
      .oneTime();
  }

  return Markup.keyboard([
    ['Landing Page', 'Korporativ sayt'],
    ['Onlayn do‘kon', 'Telegram bot / Web App'],
    [b.cancel],
  ])
    .resize()
    .oneTime();
}

function getCancelKeyboard(lang = 'uz') {
  const b = getButtons(lang);
  return Markup.keyboard([[b.cancel]]).resize();
}

function getSettingsKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('🇺🇿 O‘zbekcha', 'lang_uz'),
      Markup.button.callback('🇬🇧 English', 'lang_en'),
    ],
  ]);
}

module.exports = {
  BUTTONS,
  getButtons,
  getMainKeyboard,
  getServiceTypeKeyboard,
  getCancelKeyboard,
  getSettingsKeyboard,
};