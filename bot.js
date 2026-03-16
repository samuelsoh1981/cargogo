const TelegramBot = require('node-telegram-bot-api');

const token = '8786284011:AAEgZWi-RAj9qn1EVRghQHmangGFlp3nczg';

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "Welcome to CargoGo 🚚");
});