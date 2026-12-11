const bcrypt = require('bcrypt');
const ProdutorRuralRepository = require('../repositories/ProdutorRuralRepository');
const { gerarAccessToken } = require('../utils/token');

class AuthService {
  async registrar({ nome, cpf, telefone, email, password }) {
    if (!nome || !cpf || !email || !password) {
      const erro = new Error('Nome, CPF, e-mail e senha são obrigatórios.');
      erro.status = 400;
      throw erro;
    }

    const emailNormalizado = email.trim().toLowerCase();
    const existente = await ProdutorRuralRepository.buscarPorEmail(emailNormalizado);
    if (existente) {
      const erro = new Error('E-mail já cadastrado.');
      erro.status = 400;
      throw erro;
    }

    const saltRounds = 12;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const novoFazendeiro = await ProdutorRuralRepository.criar({
      nome,
      cpf,
      telefone,
      email: emailNormalizado,
      password_hash,
      role: 'FAZENDEIRO' // Nunca confiar no role enviado pelo frontend
    });

    // Nunca retornar password_hash ao cliente
    return {
      id: novoFazendeiro.id,
      nome: novoFazendeiro.nome,
      email: novoFazendeiro.email,
      role: novoFazendeiro.role
    };
  }

  async login({ email, password }) {
    if (!email || !password) {
      const erro = new Error('E-mail e senha são obrigatórios.');
      erro.status = 400;
      throw erro;
    }

    const emailNormalizado = email.trim().toLowerCase();
    const fazendeiro = await ProdutorRuralRepository.buscarPorEmail(emailNormalizado);

    // Mensagem genérica para não revelar se o e-mail existe
    if (!fazendeiro || !fazendeiro.active) {
      const erro = new Error('Credenciais inválidas.');
      erro.status = 401;
      throw erro;
    }

    const senhaCorreta = await bcrypt.compare(password, fazendeiro.password_hash);
    if (!senhaCorreta) {
      const erro = new Error('Credenciais inválidas.');
      erro.status = 401;
      throw erro;
    }

    const token = gerarAccessToken(fazendeiro);

    return {
      token,
      usuario: {
        id: fazendeiro.id,
        nome: fazendeiro.nome,
        email: fazendeiro.email,
        role: fazendeiro.role
      }
    };
  }
}

module.exports = new AuthService();