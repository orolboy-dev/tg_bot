function registerServicesHandler(bot, userSessions) {
  bot.hears(['🛠 Xizmatlar', '🛠 Services'], (ctx) => {
    const lang = userSessions.get(ctx.from.id)?.lang || 'uz';

    const text =
      lang === 'en'
        ? [
            '🛠 <b>Services</b>',
            '',
            '• Landing Pages & Corporate Websites',
            '• Full-Stack Web Applications (React + Node.js)',
            '• E-commerce Stores',
            '• Custom Telegram Bots & Backend APIs',
          ].join('\n')
        : [
            '🛠 <b>Xizmatlar</b>',
            '',
            '• Landing Page va korporativ saytlar',
            '• Full-Stack veb-ilovalar (React + Node.js)',
            '• Internet do‘konlar',
            '• Telegram botlar va Backend API tizimlari',
          ].join('\n');

    ctx.reply(text, { parse_mode: 'HTML' });
  });
}

module.exports = { registerServicesHandler };