const express = require('express');
const authRoutes = require('./auth.routes');
const animalRoutes = require('./animal.routes');
const adoptionRoutes = require('./adoption.routes');
const donationRoutes = require('./donation.routes');
const volunteerRoutes = require('./volunteer.routes');
const contentRoutes = require('./content.routes');
const dashboardRoutes = require('./dashboard.routes');
const uploadRoutes = require('./upload.routes');
const emergencyMessageRoutes = require('./emergencyMessage.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/animals', animalRoutes);
router.use('/adoptions', adoptionRoutes);
router.use('/donations', donationRoutes);
router.use('/volunteers', volunteerRoutes);
router.use('/content', contentRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/upload', uploadRoutes);
router.use('/messages', emergencyMessageRoutes);

module.exports = router;
