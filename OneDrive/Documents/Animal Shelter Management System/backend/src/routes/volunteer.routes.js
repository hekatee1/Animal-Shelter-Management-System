const express = require('express');
const volunteerController = require('../controllers/volunteer.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const optionalAuth = require('../middlewares/optionalAuth');
const validate = require('../middlewares/validate');
const { registerVolunteerSchema, updateVolunteerStatusSchema } = require('../validators/volunteer.validator');

const router = express.Router();

router.post('/register', optionalAuth, validate(registerVolunteerSchema), volunteerController.registerVolunteer);
router.get('/me', auth, authorize('visitor', 'admin'), volunteerController.getMyVolunteerProfile);
router.get('/', auth, authorize('admin'), volunteerController.getVolunteerProfiles);
router.patch('/:id/status', auth, authorize('admin'), validate(updateVolunteerStatusSchema), volunteerController.updateVolunteerStatus);

module.exports = router;

