const { verificarToken } = require('../utils/token');

function autenticar(req, res, next) {
  const header = req.headers.authorization;
  const [tipo, token] = header?.split(' ') ?? [];

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({
      message: 'Token não informado'
    });
  }

  try {
    const payload = verificarToken(token);

    req.auth = {
      userId: payload.sub,
      role: payload.role
    };

    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Token inválido ou expirado'
    });
  }
}

module.exports = autenticar;