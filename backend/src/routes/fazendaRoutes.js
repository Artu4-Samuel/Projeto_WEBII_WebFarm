const express = require('express');
const router = express.Router();
const FazendaController = require('../controllers/FazendaController');

router.get('/', FazendaController.listarTodas);
router.get('/:id', FazendaController.buscarPorId);
router.post('/', FazendaController.criar);
router.put('/:id', FazendaController.atualizar);
router.delete('/:id', FazendaController.deletar);

module.exports = router;const express = require('express');
const router = express.Router();
const FazendaController = require('../controllers/FazendaController');

router.post('/', FazendaController.cadastrar);

module.exports = router;
