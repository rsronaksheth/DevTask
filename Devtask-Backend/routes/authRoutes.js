const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const { signup, login , getMe , logout} = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', authMiddleware, getMe);
router.post('/logout', logout);

module.exports = router;