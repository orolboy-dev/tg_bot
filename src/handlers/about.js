function registerAboutHandler(bot, userSessions) {
  bot.hears(['👨‍💻 Men haqimda', '👨‍💻 About Me'], (ctx) => {
    const lang = userSessions.get(ctx.from.id)?.lang || 'uz';

    const text =
      lang === 'en'
        ? [
            '👨‍💻 <b>Jumanazarov O‘rolboy — Full-Stack Web Developer</b>',
            '',
            '🛠 <b>Tech Stack:</b>',
            '• Frontend: HTML, CSS, Tailwind CSS, JavaScript, React',
            '• Backend: Node.js, Express.js, Telegram Bots',
            '• Tools: Git, GitHub, Postman',
            '',
            '🔗 <b>Links & Contact:</b>',
            '• GitHub: https://github.com/orolboy-dev',
            '• Email: jumanazarovorol67@gmail.com',
          ].join('\n')
        : [
            '👨‍💻 <b>Jumanazarov O‘rolboy — Full-Stack Web Dasturchi</b>',
            '',
            '🛠 <b>Texnologiyalar:</b>',
            '• Frontend: HTML, CSS, Tailwind CSS, JavaScript, React',
            '• Backend: Node.js, Express.js, Telegram botlar',
            '• Vositalar: Git, GitHub, Postman',
            '',
            '🔗 <b>Havolalar va aloqa:</b>',
            '• GitHub: https://github.com/orolboy-dev',
            '• Email: jumanazarovorol67@gmail.com',
          ].join('\n');

    ctx.reply(text, {
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    });
  });
}

module.exports = { registerAboutHandler };