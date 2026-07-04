const express = require('express');
const pool = require('./db');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Привет, Октагон!</h1>');
});

app.get('/static', (req, res) => {
  res.json({
    header: "Hello",
    body: "Octagon NodeJS Test"
  });
});

app.get('/dynamic', (req, res) => {
  const { a, b, c } = req.query;

  if (a === undefined || b === undefined || c === undefined) {
    return res.json({ header: "Error" });
  }

  const numA = Number(a);
  const numB = Number(b);
  const numC = Number(c);

  if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
    return res.json({ header: "Error" });
  }

  const result = (numA * numB * numC) / 3;

  res.json({
    header: "Calculated",
    body: String(result)
  });
});

app.get('/getAllItems', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Items');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(null);
  }
});

app.post('/addItem', async (req, res) => {
  const { name, desc } = req.query;

  if (!name || !desc || typeof name !== 'string' || typeof desc !== 'string') {
    return res.json(null);
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO Items (name, `desc`) VALUES (?, ?)',
      [name, desc]
    );
    const [rows] = await pool.query('SELECT * FROM Items WHERE id = ?', [result.insertId]);
    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json(null);
  }
});

app.post('/deleteItem', async (req, res) => {
  const { id } = req.query;
  const numId = Number(id);

  if (id === undefined || isNaN(numId)) {
    return res.json(null);
  }

  try {
    const [rows] = await pool.query('SELECT * FROM Items WHERE id = ?', [numId]);
    if (rows.length === 0) {
      return res.json({});
    }
    const item = rows[0];
    await pool.query('DELETE FROM Items WHERE id = ?', [numId]);
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json(null);
  }
});

app.post('/updateItem', async (req, res) => {
  const { id, name, desc } = req.query;
  const numId = Number(id);

  if (id === undefined || isNaN(numId) || !name || !desc) {
    return res.json(null);
  }

  try {
    const [rows] = await pool.query('SELECT * FROM Items WHERE id = ?', [numId]);
    if (rows.length === 0) {
      return res.json({});
    }
    await pool.query(
      'UPDATE Items SET name = ?, `desc` = ? WHERE id = ?',
      [name, desc, numId]
    );
    const [updated] = await pool.query('SELECT * FROM Items WHERE id = ?', [numId]);
    res.json(updated[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json(null);
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}/`);
});