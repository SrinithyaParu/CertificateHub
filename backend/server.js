// Minimal Express backend for Certificate Hub
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

// In-memory demo users. Replace with real DB in production.
const users = [
  { username: 'admin', password: bcrypt.hashSync('adminpass', 10), role: 'ADMIN' },
  { username: 'user', password: bcrypt.hashSync('userpass', 10), role: 'USER' }
];

app.get('/', (req, res) => {
  res.send('Certificate Hub backend is running');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });

  const user = users.find((u) => u.username === username);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const passwordMatches = bcrypt.compareSync(password, user.password);
  if (!passwordMatches) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

  res.json({ token, role: user.role, user: { username: user.username, role: user.role } });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
