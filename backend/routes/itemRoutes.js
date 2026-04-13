const express = require('express');
const auth = require('../middleware/auth');
const itemController = require('../controllers/itemController');

const router = express.Router();

// All routes are protected
router.get('/stats', auth, itemController.getStats);
router.get('/', auth, itemController.getAllItems);
router.get('/:id', auth, itemController.getItem);
router.post('/', auth, itemController.createItem);
router.put('/:id', auth, itemController.updateItem);
router.delete('/:id', auth, itemController.deleteItem);

module.exports = router;
