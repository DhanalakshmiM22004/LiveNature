require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const store = require('./utils/userStore');

// No JWT_SECRET in .env? Create and reuse a local one automatically.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith('your_')) {
  process.env.JWT_SECRET = store.localSecret();
}

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => res.json({ ok: true, name: 'LiveNature API', storage: store.mode() }));
app.use('/auth', authRoutes);

const PORT = process.env.PORT || 5000;

store.init().then((mode) => {
  app.listen(PORT, () => {
    console.log(mode === 'mongo' ? '✅ Connected to MongoDB' : '💾 Using local file storage: Backend/data/users.json');
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
