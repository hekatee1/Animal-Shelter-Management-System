const express = require('express');
const contentController = require('../controllers/content.controller');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { createContentSchema, updateContentSchema } = require('../validators/content.validator');

const router = express.Router();

router.get('/', contentController.getPublicContent);
router.get('/slug/:slug', contentController.getContentBySlug);
router.get('/manage/all', auth, authorize('admin'), contentController.getAllContent);

router.post('/', auth, authorize('admin'), validate(createContentSchema), contentController.createContent);
router.put('/:id', auth, authorize('admin'), validate(updateContentSchema), contentController.updateContent);
router.delete('/:id', auth, authorize('admin'), contentController.deleteContent);

module.exports = router;

