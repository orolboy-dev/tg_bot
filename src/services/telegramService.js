const config = require('../config/config');

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendOrderToAdmin(bot, orderData) {
  if (!config.adminChatId) {
    throw new Error('ADMIN_CHAT_ID .env faylida ko‘rsatilmagan!');
  }

  const { name, serviceType, description, username, userId } = orderData;

  const userLink = username
    ? `@${escapeHtml(username)}`
    : `<a href="tg://user?id=${userId}">Profilga o‘tish</a>`;

  const message = [
    '📩 <b>Yangi murojaat keldi!</b>',
    '',
    `👤 <b>Ism:</b> ${escapeHtml(name)}`,
    `🔗 <b>Telegram:</b> ${userLink}`,
    `🛠 <b>Sayt / Xizmat turi:</b> ${escapeHtml(serviceType)}`,
    '📝 <b>Loyiha tavsifi:</b>',
    escapeHtml(description),
  ].join('\n');

  const sentMsg = await bot.telegram.sendMessage(config.adminChatId, message, {
    parse_mode: 'HTML',
  });

  return sentMsg;
}

module.exports = { sendOrderToAdmin, escapeHtml };