const express = require('express');const express = require('express');
const router = express.Router();
const ManutencaoController = require('../controllers/ManutencaoController');

router.get('/', ManutencaoController.listarTodas);
router.get('/:id', ManutencaoController.buscarPorId);
router.post('/', ManutencaoController.criar);
router.put('/:id', ManutencaoController.atualizar);
router.delete('/:id', ManutencaoController.deletar);

module.exports = router;
const router = express.Router();
const ManutencaoController = require('../controllers/ManutencaoController');

router.post('/', ManutencaoController.cadastrar);

module.exports = router;
