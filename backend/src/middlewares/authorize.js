function permitir(...papeisPermitidos) {
  return (req, res, next) => {
    if (!req.auth) {
      return res.status(401).json({
        message: 'Autenticação necessária'
      });
    }

    if (!papeisPermitidos.includes(req.auth.role)) {
      return res.status(403).json({
        message: 'Acesso não permitido'
      });
    }

    next();
  };
}

module.exports = permitir;