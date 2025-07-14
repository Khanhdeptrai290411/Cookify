const express = require('express');
const router = express.Router();
const AuthController = require('../controller/authController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Protected routes (require authentication)
router.get('/profile', auth, AuthController.getProfile);
router.put('/profile', auth, upload.single('avatar'), AuthController.updateProfile);

module.exports = router; 