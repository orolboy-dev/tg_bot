const { Markup } = require('telegraf');
const { getMainKeyboard } = require('../keyboards/mainKeyboard');

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getInitialLangKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('🇺🇿 O‘zbekcha', 'init_lang_uz'),
      Markup.button.callback('🇬🇧 English', 'init_lang_en'),
    ],
  ]);
}

function getWelcomeText(ctx, lang) {
  const name = escapeHtml(ctx.from.first_name || (lang === 'en' ? 'there' : 'do‘st'));
  return lang === 'en'
    ? `Hi, ${name}! I'm <b>Dev Assistant</b>. Choose an option below:`
    : `Assalomu alaykum, ${name}! Men <b>Dev Assistant</b> botiman. Kerakli bo‘limni tanlang:`;
}

function registerStartHandler(bot, userSessions) {
  bot.start((ctx) => {
    const userId = ctx.from.id;
    const existing = userSessions.get(userId);

    if (!existing?.lang) {
      userSessions.set(userId, { lang: null, step: null, draft: {} });
      return ctx.reply(
        'Tilni tanlang / Choose your language:',
        getInitialLangKeyboard()
      );
    }

    const lang = existing.lang;
    userSessions.set(userId, { lang, step: null, draft: {} });

    return ctx.reply(getWelcomeText(ctx, lang), {
      parse_mode: 'HTML',
      ...getMainKeyboard(lang),
    });
  });

  bot.action(['init_lang_uz', 'init_lang_en'], async (ctx) => {
    const userId = ctx.from.id;
    const lang = ctx.match[0] === 'init_lang_en' ? 'en' : 'uz';

    userSessions.set(userId, { lang, step: null, draft: {} });

    await ctx.answerCbQuery(lang === 'en' ? 'English selected' : 'O‘zbekcha tanlandi');
    await ctx.editMessageText(
      lang === 'en' ? 'Language set to English.' : 'Til O‘zbekcha qilib tanlandi.'
    );

    await ctx.reply(getWelcomeText(ctx, lang), {
      parse_mode: 'HTML',
      ...getMainKeyboard(lang),
    });
  });
}

module.exports = { registerStartHandler };