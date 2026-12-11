const express = require('express');
const router = express.Router();
const MaquinarioController = require('../controllers/MaquinarioController');

router.get('/', MaquinarioController.listarTodos);
router.get('/:id', MaquinarioController.buscarPorId);
router.post('/', MaquinarioController.criar);
router.put('/:id', MaquinarioController.atualizar);
router.delete('/:id', MaquinarioController.deletar);

module.exports = router;
