const controller = require('./controller.js');
const router = require('express').Router();

// CRUD Routes
router.get('/items', controller.getItems);
router.get('/items/:id', controller.getItemById);
router.put('/items/:id', controller.updateItem);
router.delete('/items/:id', controller.deleteItem);
router.post('/items', controller.createItem);


module.exports = router;
