const ProdutorRural = require('../models/ProdutorRural');

class ProdutorRuralRepository {
  async listarTodos() {
    return await ProdutorRural.findAll({
      attributes: { exclude: ['password_hash'] }
    });
  }

  async buscarPorId(id) {
    return await ProdutorRural.findByPk(id, {
      attributes: { exclude: ['password_hash'] }
    });
  }

  async buscarPorEmail(email) {
    // Retorna com password_hash apenas para validação interna no Service
    return await ProdutorRural.findOne({ where: { email } });
  }

  async criar(dados) {
    return await ProdutorRural.create(dados);
  }

  async atualizar(id, dados) {
    const produtor = await ProdutorRural.findByPk(id);
    if (!produtor) return null;
    await produtor.update(dados);
    const { password_hash, ...semSenha } = produtor.toJSON();
    return semSenha;
  }

  async deletar(id) {
    const produtor = await ProdutorRural.findByPk(id);
    if (!produtor) return false;
    await produtor.destroy();
    return true;
  }
}

module.exports = new ProdutorRuralRepository();