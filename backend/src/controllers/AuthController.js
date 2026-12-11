const AuthService = require('../services/AuthService');

class AuthController {
  async register(req, res) {
    try {
      const usuario = await AuthService.registrar(req.body);
      return res.status(201).json({
        message: 'Fazendeiro cadastrado com sucesso!',
        usuario
      });
    } catch (error) {
      return res.status(error.status || 400).json({
        message: error.message
      });
    }
  }

  async login(req, res) {
    try {
      const resultado = await AuthService.login(req.body);
      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(error.status || 401).json({
        message: error.message
      });
    }
  }
}

module.exports = new AuthController();