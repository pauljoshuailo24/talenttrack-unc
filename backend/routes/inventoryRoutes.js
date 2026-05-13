const express = require('express');
const router = express.Router();

const controller = require('../controllers/inventoryController');

router.post('/inventory', controller.createItem);
router.get('/inventory', controller.getItems);
router.put('/inventory/:id', controller.updateItem);
router.delete('/inventory/:id', controller.deleteItem);

module.exports = router;