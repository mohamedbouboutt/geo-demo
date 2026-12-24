const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const positions = [];
const ADMIN_KEY = process.env.ADMIN_KEY || 'demo1234';

app.post('/api/location', (req, res) => {
  const { lat, lon, accuracy, timestamp } = req.body || {};
  if (typeof lat !== 'number' || typeof lon !== 'number') {
    return res.status(400).json({ ok: false, error: 'Coordonnées invalides' });
  }
  const entry = {
    id: positions.length + 1,
    lat,
    lon,
    accuracy: Number(accuracy) || null,
    timestamp: timestamp || new Date().toISOString(),
    receivedAt: new Date().toISOString()
  };
  positions.push(entry);
  console.log('Position reçue :', entry);
  res.json({ ok: true });
});

app.get('/api/positions', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(403).json({ ok: false, error: 'Accès refusé' });
  }
  res.json(positions);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur prêt : http://localhost:${PORT}`);
  console.log(`Admin : http://localhost:${PORT}/admin.html?key=${ADMIN_KEY}`);
});