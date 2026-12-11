const jwt = require('jsonwebtoken');

function gerarAccessToken(usuario) {
  return jwt.sign(
    {
      role: usuario.role
    },
    process.env.JWT_SECRET,
    {
      subject: String(usuario.id),
      expiresIn: '1h',
      issuer: 'webfarm-api',
      audience: 'webfarm-client'
    }
  );
}

function verificarToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET, {
    issuer: 'webfarm-api',
    audience: 'webfarm-client'
  });
}

module.exports = {
  gerarAccessToken,
  verificarToken
};