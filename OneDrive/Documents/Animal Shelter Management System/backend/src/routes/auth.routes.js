const express = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const { loginSchema } = require('../validators/auth.validator');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/login', validate(loginSchema), authController.login);
router.get('/profile', auth, authController.getProfile);

module.exports = router;

