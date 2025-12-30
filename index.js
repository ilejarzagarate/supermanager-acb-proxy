import express from 'express';
import fetch from 'node-fetch';

const app = express();
app.use(express.json());

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const body =
      `username=${encodeURIComponent(username)}` +
      `&password=${encodeURIComponent(password)}` +
      `&origin=`;

    const response = await fetch('https://id.acb.com/api/signIn', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        'Origin': 'https://id.acb.com',
        'Referer': 'https://id.acb.com/'
      },
      body
    });

    const text = await response.text();

    res.status(response.status).send(text);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Proxy ACB en puerto 3000'));
