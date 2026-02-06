const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');

const router = express.Router();

router.get('/summary', auth, authorize('admin'), dashboardController.getDashboardSummary);

module.exports = router;

