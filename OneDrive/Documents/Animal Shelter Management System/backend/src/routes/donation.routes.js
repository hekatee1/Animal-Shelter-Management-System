const express = require('express');
const donationController = require('../controllers/donation.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const optionalAuth = require('../middlewares/optionalAuth');
const validate = require('../middlewares/validate');
const { createDonationSchema } = require('../validators/donation.validator');

const router = express.Router();

router.post('/', optionalAuth, validate(createDonationSchema), donationController.createDonation);
router.get('/mine', auth, donationController.getDonationHistory);
router.get('/stats', auth, authorize('admin'), donationController.getDonationStats);
router.get('/', auth, authorize('admin'), donationController.getAllDonations);

module.exports = router;

