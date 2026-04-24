const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8008;
const publicDir = path.join(__dirname, 'public');
const dataFile = path.join(__dirname, 'data.json');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(publicDir));

function readData() {
  return fs.promises.readFile(dataFile, 'utf8')
    .then((text) => JSON.parse(text));
}

function writeData(data) {
  return fs.promises.writeFile(dataFile, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/logs', async (req, res) => {
  try {
    const data = await readData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Unable to read logs data' });
  }
});

app.post('/api/logs', async (req, res) => {
  try {
    const message = req.body.message || req.body.msg || '';
    if (!message.trim()) {
      return res.redirect('/');
    }

    const data = await readData();
    data.logs = Array.isArray(data.logs) ? data.logs : [];
    data.logs.push({
      message: message.trim(),
      time: new Date().toISOString()
    });

    await writeData(data);
    res.redirect('/');
  } catch (error) {
    res.status(500).json({ error: 'Unable to save log entry' });
  }
});

app.listen(PORT, () => {
  console.log(`Ex-8 Express server running at http://localhost:${PORT}`);
});
