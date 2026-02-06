const express = require('express');
const emergencyMessageController = require('../controllers/emergencyMessage.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { emergencyMessageSchema } = require('../validators/emergencyMessage.validator');

const router = express.Router();

router.post('/', validate(emergencyMessageSchema), emergencyMessageController.createEmergencyMessage);
router.get('/', auth, authorize('admin'), emergencyMessageController.getEmergencyMessages);

module.exports = router;
