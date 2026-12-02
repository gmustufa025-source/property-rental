const express = require('express');
const router = express.Router();
const { createProperty, getAllProperties, getSingleProperty, getMyProperties, updateProperty, deleteProperty } = require('../controllers/propertyController');
const { protect, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/', getAllProperties);
router.get('/my', protect, authorize('owner', 'admin'), getMyProperties);
router.get('/:id', getSingleProperty);
router.post('/', protect, authorize('owner', 'admin'), upload.array('images', 5), createProperty);
router.put('/:id', protect, authorize('owner', 'admin'), updateProperty);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteProperty);

module.exports = router;