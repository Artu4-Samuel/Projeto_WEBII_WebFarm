const express = require('express');
const router = express.Router();
const ProducaoAgricolaController = require('../controllers/ProducaoAgricolaController');

router.get('/', ProducaoAgricolaController.listarTodas);
router.get('/:id', ProducaoAgricolaController.buscarPorId);
router.post('/', ProducaoAgricolaController.criar);
router.put('/:id', ProducaoAgricolaController.atualizar);
router.delete('/:id', ProducaoAgricolaController.deletar);

module.exports = router;const express = require('express');
const router = express.Router();
const ProducaoAgricolaController = require('../controllers/ProducaoAgricolaController');

router.post('/', ProducaoAgricolaController.cadastrar);

module.exports = router;
