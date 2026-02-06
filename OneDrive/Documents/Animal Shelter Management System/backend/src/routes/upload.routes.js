const express = require('express');
const uploadController = require('../controllers/upload.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const upload = require('../middlewares/upload');

const router = express.Router();

// Upload single image (admin only)
router.post('/image', auth, authorize('admin'), upload.single('image'), uploadController.uploadImage);

module.exports = router;

