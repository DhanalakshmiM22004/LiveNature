const express = require('express');
const { signup, signin, updateProfile } = require('../controllers/authController');

const router = express.Router();

// Sign Up Route
router.post('/signup', signup);

// Sign In Route
router.post('/signin', signin);

// Save the person's name (needs the login token)
router.patch('/profile', updateProfile);

module.exports = router;
