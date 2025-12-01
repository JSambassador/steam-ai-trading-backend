const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { validateRegistration } = require('../validators/authValidator');

router.post('/register', validateRegistration, AuthController.register);
router.get('/verify-email', AuthController.verifyEmail);

module.exports = router;
