const express = require('express');
const adoptionController = require('../controllers/adoption.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const optionalAuth = require('../middlewares/optionalAuth');
const validate = require('../middlewares/validate');
const { adoptionApplicationSchema, adoptionStatusSchema } = require('../validators/adoption.validator');

const router = express.Router();

router.post('/', optionalAuth, authorize('visitor'), validate(adoptionApplicationSchema), adoptionController.applyForAdoption);
router.get('/mine', auth, adoptionController.getMyApplications);
router.get('/', auth, authorize('admin'), adoptionController.getAllApplications);
router.patch('/:id/status', auth, authorize('admin'), validate(adoptionStatusSchema), adoptionController.updateApplicationStatus);

module.exports = router;

