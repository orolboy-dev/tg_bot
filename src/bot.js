const { Telegraf } = require('telegraf');
const config = require('./config/config');
const { registerStartHandler } = require('./handlers/start');
const { registerAboutHandler } = require('./handlers/about');
const { registerProjectsHandler } = require('./handlers/projects');
const { registerServicesHandler } = require('./handlers/services');
const { registerContactHandler } = require('./handlers/contact');

const bot = new Telegraf(config.botToken);

const userSessions = new Map();
const messageToUserMap = new Map();

registerStartHandler(bot, userSessions);
registerAboutHandler(bot, userSessions);
registerProjectsHandler(bot, userSessions);
registerServicesHandler(bot, userSessions);
registerContactHandler(bot, userSessions, messageToUserMap);

bot.catch((err, ctx) => {
  console.error(`Bot xatosi (${ctx.updateType}):`, err);
});

bot.launch().then(() => {
  console.log('Dev Assistant bot ishga tushdi...');
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));