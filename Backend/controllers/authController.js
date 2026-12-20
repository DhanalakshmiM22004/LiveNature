const bcrypt = require('bcryptjs');
const jwt = require('../utils/jwt');
const store = require('../utils/userStore');
const { prettyName } = require('../utils/names');

exports.signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body || {};
    if (!fullName || !email || !password) return res.status(400).json({ error: 'All fields are required' });
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

    if (await store.findByEmail(email)) return res.status(400).json({ error: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    await store.create({ fullName: fullName.trim(), email, password: hashedPassword });

    res.json({ message: 'User registered successfully!', fullName });
  } catch (err) {
    console.error('Signup error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = await store.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // older accounts may have no saved name: show a tidy name from the email and ask for the real one
    const needsName = !user.fullName;
    const fullName = user.fullName || prettyName(email);
    const token = jwt.sign({ id: user.id, fullName }, process.env.JWT_SECRET, 60 * 60);
    res.json({ message: 'Login successful!', token, fullName, needsName });
  } catch (err) {
    console.error('Signin error:', err.message);
    res.status(500).json({ error: 'Server error' });
