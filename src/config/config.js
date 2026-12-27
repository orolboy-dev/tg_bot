require('dotenv').config();

const config = {
  botToken: process.env.BOT_TOKEN,
  adminChatId: process.env.ADMIN_CHAT_ID,
  portfolioUrl: process.env.PORTFOLIO_URL || 'https://example.com',
  developerName: process.env.DEV_NAME || 'Web Developer',
};

if (!config.botToken) {
  throw new Error('BOT_TOKEN .env faylida ko‘rsatilmagan!');
}

module.exports = config;