import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';

app.get('/', async (req, res) => {
  try {
    const client = await MongoClient.connect(MONGODB_URI);
    const db = client.db('test');
    const count = await db.collection('users').countDocuments();
    await client.close();
    res.send(`👋 1Вітаю! У базі ${count} користувачів.`);
  } catch (err) {
    res.status(500).send('❌ Помилка підключення до MongoDB');
  }
});

app.listen(PORT, () => {
  console.log(`✅ Сервер працює на http://localhost:${PORT}`);
});