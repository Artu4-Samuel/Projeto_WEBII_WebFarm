const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const autenticar = require('../middlewares/authenticate');

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Rota para verificar o perfil do fazendeiro logado
router.get('/profile', autenticar, (req, res) => {
  res.json({
    message: 'Área autenticada',
    userId: req.auth.userId,
    role: req.auth.role
  });
});

module.exports = router;