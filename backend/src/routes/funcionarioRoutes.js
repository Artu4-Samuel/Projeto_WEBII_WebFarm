const express = require('express');
const router = express.Router();
const FuncionariosController = require('../controllers/FuncionariosController');

router.get('/', FuncionariosController.listarTodos);
router.get('/:id', FuncionariosController.buscarPorId);
router.post('/', FuncionariosController.criar);
router.put('/:id', FuncionariosController.atualizar);
router.delete('/:id', FuncionariosController.deletar);

module.exports = router;const express = require('express');
const router = express.Router();
const FuncionariosController = require('../controllers/FuncionariosController');

router.post('/', FuncionariosController.cadastrar);

module.exports = router;
