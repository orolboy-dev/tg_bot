const { Markup } = require('telegraf');
const config = require('../config/config');

function registerProjectsHandler(bot, userSessions) {
  bot.hears(['🚀 Loyihalarim', '🚀 My Projects'], (ctx) => {
    const lang = userSessions.get(ctx.from.id)?.lang || 'uz';

    const text =
      lang === 'en'
        ? [
            '🚀 <b>Selected Projects</b>',
            '',
            '1. <b>Restaurants</b> — Restaurant web application',
            '   https://restaurants-seven-zeta.vercel.app/',
            '2. <b>Toifa</b> — Categorized web platform',
            '   https://toifa.vercel.app/',
            '3. <b>SpeakBridge AI</b> — AI-powered communication app',
            '   https://speakbridge-ai-mu.vercel.app/',
          ].join('\n')
        : [
            '🚀 <b>Tayyor loyihalar</b>',
            '',
            '1. <b>Restaurants</b> — Restoranlar veb-ilovasi',
            '   https://restaurants-seven-zeta.vercel.app/',
            '2. <b>Toifa</b> — Turkumlangan veb-platforma',
            '   https://toifa.vercel.app/',
            '3. <b>SpeakBridge AI</b> — AI asosidagi muloqot ilovasi',
            '   https://speakbridge-ai-mu.vercel.app/',
          ].join('\n');

    ctx.reply(text, {
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    });
  });

  bot.hears(['🌐 Portfolio'], (ctx) => {
    const lang = userSessions.get(ctx.from.id)?.lang || 'uz';

    ctx.reply(
      lang === 'en' ? '🌐 Open live demos & GitHub:' : '🌐 Tayyor loyihalar va GitHub:',
      Markup.inlineKeyboard([
        [Markup.button.url('🍽 Restaurants', 'https://restaurants-seven-zeta.vercel.app/')],
        [Markup.button.url('🗂 Toifa', 'https://toifa.vercel.app/')],
        [Markup.button.url('🎙 SpeakBridge AI', 'https://speakbridge-ai-mu.vercel.app/')],
        [Markup.button.url('💻 GitHub Profile', 'https://github.com/orolboy-dev')],
      ])
    );
  });
}

module.exports = { registerProjectsHandler };