// Stores users either in MongoDB (if DB_URI works) or in a local file (Backend/data/users.json).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dns = require('dns');
const mongoose = require('mongoose');
const { pickName } = require('./names');

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE = path.join(DATA_DIR, 'users.json');
let mode = 'file';

const norm = (e) => String(e || '').toLowerCase().trim();

const readFile = () => {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return []; }
};
const writeFile = (users) => {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(users, null, 2));
  fs.renameSync(tmp, FILE);
};

const toPlain = (u) => (u ? { id: String(u._id || u.id), fullName: pickName(u), email: u.email, password: u.password } : null);

exports.mode = () => mode;

exports.init = async () => {
  const uri = (process.env.DB_URI || '').trim();
  if (!uri || uri.toLowerCase() === 'local' || uri.startsWith('your_')) {
    mode = 'file';
    return mode;
  }

  const connect = () => mongoose.connect(uri, { serverSelectionTimeoutMS: 7000 });
  let lastError;
  try {
    await connect();
    mode = 'mongo';
    return mode;
  } catch (err) {
    lastError = err;
  }

  // "querySrv ECONNREFUSED" = this computer's DNS cannot look up the Atlas address. Retry with Google/Cloudflare DNS.
  if (/querySrv|ECONNREFUSED|ENOTFOUND|ETIMEOUT/i.test(lastError.message)) {
    try {
      await mongoose.disconnect().catch(() => {});
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await connect();
      mode = 'mongo';
      return mode;
    } catch (err) {
      lastError = err;
    }
  }

  console.warn(`\n⚠️  Could not connect to MongoDB: ${lastError.message}`);
  console.warn('   Using local file storage instead (Backend/data/users.json).\n');
  await mongoose.disconnect().catch(() => {});
  mode = 'file';
  return mode;
};

exports.findByEmail = async (email) => {
  const e = norm(email);
  // .lean() = raw record, so older accounts that saved the name under another field are still read
  if (mode === 'mongo') return toPlain(await require('../models/User').findOne({ email: e }).lean());
  return toPlain(readFile().find((u) => u.email === e));
};

// Saves the person's name on their account
exports.updateName = async (id, fullName) => {
  if (mode === 'mongo') {
    await require('../models/User').updateOne({ _id: id }, { $set: { fullName } });
    return;
  }
  const users = readFile();
  const user = users.find((u) => u.id === id);
  if (user) {
    user.fullName = fullName;
    writeFile(users);
  }
};

exports.create = async ({ fullName, email, password }) => {
  const e = norm(email);
  if (mode === 'mongo') {
    return toPlain(await new (require('../models/User'))({ fullName, email: e, password }).save());
  }
  const users = readFile();
  const user = { id: crypto.randomUUID(), fullName, email: e, password, createdAt: new Date().toISOString() };
  users.push(user);
  writeFile(users);
  return toPlain(user);
};

// Secret used to sign login tokens when JWT_SECRET is not set in .env (created once, then reused).
exports.localSecret = () => {
  const f = path.join(DATA_DIR, 'jwt-secret.txt');
  try { return fs.readFileSync(f, 'utf8').trim(); } catch { /* create below */ }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const secret = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(f, secret);
  return secret;
};
