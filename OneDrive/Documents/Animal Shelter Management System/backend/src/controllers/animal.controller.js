const Animal = require('../models/Animal');
const { successResponse } = require('../utils/apiResponse');

const createAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.create(req.body);
    return successResponse(res, { animal }, 'Animal profile created', 201);
  } catch (error) {
    return next(error);
  }
};

const getAnimals = async (req, res, next) => {
  try {
    const { status, species, adoptable } = req.query;
    const filter = {};
    if (status) filter.adoptionStatus = status;
    if (species) filter.species = species;
    if (adoptable !== undefined) filter.isAdoptable = adoptable === 'true';

    const animals = await Animal.find(filter).sort({ createdAt: -1 });
    return successResponse(res, { animals });
  } catch (error) {
    return next(error);
  }
};

const getAnimalById = async (req, res, next) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    return successResponse(res, { animal });
  } catch (error) {
    return next(error);
  }
};

const updateAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    return successResponse(res, { animal }, 'Animal profile updated');
  } catch (error) {
    return next(error);
  }
};

const deleteAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    return successResponse(res, {}, 'Animal profile deleted');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createAnimal,
  getAnimals,
  getAnimalById,
  updateAnimal,
  deleteAnimal,
};

