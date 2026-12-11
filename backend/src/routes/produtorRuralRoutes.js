const express = require('express');
const router = express.Router();
const ProdutorRuralController = require('../controllers/ProdutorRuralController');

router.get('/', ProdutorRuralController.listarTodos);
router.get('/:id', ProdutorRuralController.buscarPorId);
router.post('/', ProdutorRuralController.criar);
router.put('/:id', ProdutorRuralController.atualizar);
router.delete('/:id', ProdutorRuralController.deletar);

module.exports = router;const express = require('express');
const router = express.Router();
const ProdutorRuralController = require('../controllers/ProdutorRuralController');

router.post('/', ProdutorRuralController.cadastrar);

module.exports = router;
