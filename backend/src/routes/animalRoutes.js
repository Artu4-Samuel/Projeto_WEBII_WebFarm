const express = require('express');
const router = express.Router();
const AnimalController = require('../controllers/AnimalController');

router.get('/', AnimalController.listarTodos);
router.get('/:id', AnimalController.buscarPorId);
router.post('/', AnimalController.criar);
router.put('/:id', AnimalController.atualizar);
router.delete('/:id', AnimalController.deletar);

module.exports = router;
