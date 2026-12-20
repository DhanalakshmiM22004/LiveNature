require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const store = require('./utils/userStore');

// No JWT_SECRET set? Create and reuse a local one automatically.
// (On Render, set JWT_SECRET in Environment so logins survive restarts.)
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith('your_')) {
  process.env.JWT_SECRET = store.localSecret();
}

const app = express();
app.use(express.json());
app.use(cors());

// Quick check: open /health in the browser to see if the server is running and where users are saved
app.get('/health', (req, res) => res.json({ ok: true, name: 'LiveNature API', storage: store.mode() }));
app.use('/auth', authRoutes);

// Serve the built website (the "dist" folder created by "npm run build")
const dist = path.join(__dirname, '..', 'dist');
if (fs.existsSync(path.join(dist, 'index.html'))) {
  app.use(express.static(dist));
  // any other page address (/favorites, /plant/zz-plant ...) opens the React app
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/auth')) return next();
    res.sendFile(path.join(dist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => res.json({ ok: true, name: 'LiveNature API', storage: store.mode() }));
}

const PORT = process.env.PORT || 5000;

store.init().then((mode) => {
  app.listen(PORT, () => {
    if (mode === 'mongo') {
      console.log('✅ Connected to MongoDB');
    } else {
      console.log('💾 Using local file storage: Backend/data/users.json');
      if (process.env.RENDER || process.env.NODE_ENV === 'production') {
        console.warn('⚠️  Online servers delete local files on restart. Set DB_URI (MongoDB Atlas) in Environment so users are kept.');
      }
    }
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
