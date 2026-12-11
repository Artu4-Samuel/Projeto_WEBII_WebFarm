const express = require('express');
const router = express.Router();
const FornecedorController = require('../controllers/FornecedorController');

router.get('/', FornecedorController.listarTodos);
router.get('/:id', FornecedorController.buscarPorId);
router.post('/', FornecedorController.criar);
router.put('/:id', FornecedorController.atualizar);
router.delete('/:id', FornecedorController.deletar);

module.exports = router;const express = require('express')
const FornecedorService = require('../services/FornecedorService');
const FornecedorController = require('../controllers/FornecedorController');

router.post('/', FornecedorController.cadastrar)
