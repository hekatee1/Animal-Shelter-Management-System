const express = require('express');
const animalController = require('../controllers/animal.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { createAnimalSchema, updateAnimalSchema } = require('../validators/animal.validator');

const router = express.Router();

router.get('/', animalController.getAnimals);
router.get('/:id', animalController.getAnimalById);

router.post('/', auth, authorize('admin'), validate(createAnimalSchema), animalController.createAnimal);
router.put('/:id', auth, authorize('admin'), validate(updateAnimalSchema), animalController.updateAnimal);
router.delete('/:id', auth, authorize('admin'), animalController.deleteAnimal);

module.exports = router;

