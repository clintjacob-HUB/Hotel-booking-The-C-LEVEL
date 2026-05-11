const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

router.get('/', roomController.getRooms);
router.post('/', roomController.addRoom);
router.put('/:id', roomController.editRoom);
router.delete('/:id', roomController.removeRoom);

module.exports = router;