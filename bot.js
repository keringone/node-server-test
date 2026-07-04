const { TelegramBot } = require('node-telegram-bot-api');

const token = '8843618042:AAGB_1FyRqgZS-ewg1RNzcFMMk_u10zgUSI';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Привет, октагон!');
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const helpText = `Доступные команды:
/site - отправляет ссылку на сайт Октагона
/creator - отправляет ФИО создателя бота`;
  bot.sendMessage(chatId, helpText);
});

bot.onText(/\/site/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'https://octagon-students.ru');
});

bot.onText(/\/creator/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Fedorov Mihail');
});

console.log('Бот запущен...');