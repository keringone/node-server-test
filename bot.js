const { TelegramBot } = require('node-telegram-bot-api');
const pool = require('./db');

const token = '8843618042:AAGB_1FyRqgZS-ewg1RNzcFMMk_u10zgUSI';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Привет, октагон!');
});

bot.onText(/\/help/, (msg) => {
  const helpText = `Доступные команды:
/site - отправляет ссылку на сайт Октагона
/creator - отправляет ФИО создателя бота
/randomItem - случайный предмет из базы данных
/getItemByID <id> - предмет по ID
/deleteItem <id> - удаляет предмет по ID`;
  bot.sendMessage(msg.chat.id, helpText);
});

bot.onText(/\/site/, (msg) => {
  bot.sendMessage(msg.chat.id, 'https://octagon-students.ru');
});

bot.onText(/\/creator/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Fedorov Mihail');
});

bot.onText(/\/randomItem/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    const [rows] = await pool.query('SELECT * FROM Items ORDER BY RAND() LIMIT 1');
    if (rows.length === 0) {
      return bot.sendMessage(chatId, 'В базе пока нет предметов.');
    }
    const item = rows[0];
    bot.sendMessage(chatId, `(${item.id}) - ${item.name}: ${item.desc}`);
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, 'Ошибка при обращении к базе данных.');
  }
});

bot.onText(/\/getItemByID (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const id = Number(match[1]);

  if (isNaN(id)) {
    return bot.sendMessage(chatId, 'Ошибка: ID должен быть числом.');
  }

  try {
    const [rows] = await pool.query('SELECT * FROM Items WHERE id = ?', [id]);
    if (rows.length === 0) {
      return bot.sendMessage(chatId, 'Ошибка: предмет с таким ID не найден.');
    }
    const item = rows[0];
    bot.sendMessage(chatId, `(${item.id}) - ${item.name}: ${item.desc}`);
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, 'Ошибка при обращении к базе данных.');
  }
});

bot.onText(/\/deleteItem (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const id = Number(match[1]);

  if (isNaN(id)) {
    return bot.sendMessage(chatId, 'Ошибка');
  }

  try {
    const [rows] = await pool.query('SELECT * FROM Items WHERE id = ?', [id]);
    if (rows.length === 0) {
      return bot.sendMessage(chatId, 'Ошибка');
    }
    await pool.query('DELETE FROM Items WHERE id = ?', [id]);
    bot.sendMessage(chatId, 'Удачно');
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, 'Ошибка');
  }
});

console.log('Бот запущен...');