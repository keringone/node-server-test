const { TelegramBot } = require('node-telegram-bot-api');

const token = '8843618042:AAGB_1FyRqgZS-ewg1RNzcFMMk_u10zgUSI';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Привет, октагон!');
});

console.log('Бот запущен...');