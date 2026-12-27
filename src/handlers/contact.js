const config = require('../config/config');
const {
  getMainKeyboard,
  getServiceTypeKeyboard,
  getCancelKeyboard,
  getSettingsKeyboard,
} = require('../keyboards/mainKeyboard');
const { sendOrderToAdmin, escapeHtml } = require('../services/telegramService');

function registerContactHandler(bot, userSessions, messageToUserMap) {
  bot.hears(['⚙️ Sozlamalar', '⚙️ Settings'], (ctx) => {
    const lang = userSessions.get(ctx.from.id)?.lang || 'uz';
    ctx.reply(
      lang === 'en' ? '⚙️ Choose language:' : '⚙️ Tilni tanlang:',
      getSettingsKeyboard()
    );
  });

  bot.action(['lang_uz', 'lang_en'], async (ctx) => {
    const userId = ctx.from.id;
    const lang = ctx.match[0] === 'lang_en' ? 'en' : 'uz';
    const session = userSessions.get(userId) || { draft: {} };
    userSessions.set(userId, { ...session, lang });

    await ctx.answerCbQuery(lang === 'en' ? 'Language updated' : 'Til yangilandi');
    await ctx.editMessageText(
      lang === 'en' ? 'Language set to English.' : 'Til O‘zbekcha qilib o‘rnatildi.'
    );
    await ctx.reply(
      lang === 'en' ? 'Main menu:' : 'Asosiy menyu:',
      getMainKeyboard(lang)
    );
  });

  bot.hears(['📩 Bog‘lanish', '📩 Contact Me'], (ctx) => {
    const userId = ctx.from.id;
    const lang = userSessions.get(userId)?.lang || 'uz';

    userSessions.set(userId, {
      lang,
      step: 'WAITING_NAME',
      draft: {},
    });

    ctx.reply(
      lang === 'en' ? 'Please enter your name:' : 'Ismingizni kiriting:',
      getCancelKeyboard(lang)
    );
  });

  bot.hears(['❌ Bekor qilish', '❌ Cancel'], (ctx) => {
    const userId = ctx.from.id;
    const lang = userSessions.get(userId)?.lang || 'uz';

    userSessions.set(userId, { lang, step: null, draft: {} });
    ctx.reply(
      lang === 'en' ? 'Request cancelled.' : 'Murojaat bekor qilindi.',
      getMainKeyboard(lang)
    );
  });

  bot.on('text', async (ctx, next) => {
    const isAdmin = String(ctx.from.id) === String(config.adminChatId);
    const replyMessage = ctx.message.reply_to_message;

    // 1) Admin murojaatga Reply qilsa -> mijozga yuboradi
    if (isAdmin && replyMessage && messageToUserMap) {
      const targetUserId = messageToUserMap.get(replyMessage.message_id);

      if (targetUserId) {
        const answerText = ctx.message.text.trim();
        const targetLang = userSessions.get(targetUserId)?.lang || 'uz';

        const header =
          targetLang === 'en'
            ? '💬 <b>Reply from the developer:</b>'
            : '💬 <b>Dasturchidan javob:</b>';

        try {
          await bot.telegram.sendMessage(
            targetUserId,
            `${header}\n\n${escapeHtml(answerText)}`,
            { parse_mode: 'HTML' }
          );
          return ctx.reply('✅ Javob mijozga yuborildi.');
        } catch (err) {
          console.error('Mijozga javob yuborishda xatolik:', err);
          return ctx.reply('⚠️ Mijozga javob yuborib bo‘lmadi.');
        }
      }
    }

    // 2) Mijoz murojaat jarayonida bo'lsa
    const userId = ctx.from.id;
    const session = userSessions.get(userId);

    if (!session || !session.step) {
      return next();
    }

    const text = ctx.message.text.trim();
    const lang = session.lang || 'uz';

    if (session.step === 'WAITING_NAME') {
      session.draft.name = text;
      session.step = 'WAITING_SERVICE';
      userSessions.set(userId, session);

      return ctx.reply(
        lang === 'en'
          ? 'What kind of website or service do you need?'
          : 'Sizga qanday sayt yoki xizmat kerak?',
        getServiceTypeKeyboard(lang)
      );
    }

    if (session.step === 'WAITING_SERVICE') {
      session.draft.serviceType = text;
      session.step = 'WAITING_DESCRIPTION';
      userSessions.set(userId, session);

      return ctx.reply(
        lang === 'en'
          ? 'Briefly describe your project (goals, deadline, budget):'
          : 'Loyiha haqida qisqacha yozing (maqsad, muddat, budjet):',
        getCancelKeyboard(lang)
      );
    }

    if (session.step === 'WAITING_DESCRIPTION') {
      session.draft.description = text;

      try {
        const sentMsg = await sendOrderToAdmin(bot, {
          name: session.draft.name,
          serviceType: session.draft.serviceType,
          description: session.draft.description,
          username: ctx.from.username,
          userId,
        });

        if (sentMsg?.message_id && messageToUserMap) {
          messageToUserMap.set(sentMsg.message_id, userId);
        }

        userSessions.set(userId, { lang, step: null, draft: {} });

        return ctx.reply(
          lang === 'en'
            ? '✅ Your request has been sent! I will contact you soon.'
            : '✅ Murojaatingiz qabul qilindi! Tez orada bog‘lanaman.',
          getMainKeyboard(lang)
        );
      } catch (err) {
        console.error('Telegram xabar yuborishda xatolik:', err);
        return ctx.reply(
          lang === 'en'
            ? '⚠️ Failed to send request. Please try again later.'
            : '⚠️ Murojaatni yuborishda xatolik yuz berdi. Keyinroq urinib ko‘ring.',
          getCancelKeyboard(lang)
        );
      }
    }

    return next();
  });
}

module.exports = { registerContactHandler };