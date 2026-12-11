process.env.JWT_SECRET = 'chave_teste_webfarm_bdd';

const { loadFeature, defineFeature } = require('jest-cucumber');
const AuthService = require('../backend/src/services/AuthService');
const ProdutorRuralRepository = require('../backend/src/repositories/ProdutorRuralRepository');

const feature = loadFeature('./features/autenticacao.feature');

defineFeature(feature, (test) => {
  // Banco em memória simulado para isolar os testes unitários/BDD
  let bancoFazendeiros;
  let resultado;
  let erroCapturado;

  beforeEach(() => {
    bancoFazendeiros = [];
    resultado = null;
    erroCapturado = null;

    // Mock dos métodos do Repository para não sujar o SQLite real durante os testes
    jest.spyOn(ProdutorRuralRepository, 'buscarPorEmail').mockImplementation(async (email) => {
      return bancoFazendeiros.find((f) => f.email === email) || null;
    });

    jest.spyOn(ProdutorRuralRepository, 'criar').mockImplementation(async (dados) => {
      const novo = {
        id: bancoFazendeiros.length + 1,
        active: true,
        ...dados
      };
      bancoFazendeiros.push(novo);
      return novo;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Passos reutilizáveis (Regex)
  const dadoNaoExisteFazendeiro = (given) => {
    given(/^que não existe fazendeiro cadastrado com o email "(.*)"$/, (email) => {
      bancoFazendeiros = bancoFazendeiros.filter((f) => f.email !== email);
    });
  };

  const dadoJaExisteFazendeiro = (given) => {
    given(/^que já existe um fazendeiro cadastrado com email "(.*)" e senha "(.*)"$/, async (email, senha) => {
      await AuthService.registrar({
        nome: 'Fazendeiro Existente',
        cpf: '00011122233',
        telefone: '83999999999',
        email,
        password: senha
      });
    });
  };

  const quandoSolicitarCadastro = (when) => {
    when(
      /^o fazendeiro "(.*)" com CPF "(.*)" solicitar cadastro com email "(.*)" e senha "(.*)"$/,
      async (nome, cpf, email, password) => {
        try {
          resultado = await AuthService.registrar({
            nome,
            cpf,
            telefone: '83988887777',
            email,
            password
          });
        } catch (err) {
          erroCapturado = err;
        }
      }
    );
  };

  const quandoTentarLogin = (when) => {
    when(/^tentar fazer login com email "(.*)" e senha "(.*)"$/, async (email, password) => {
      try {
        resultado = await AuthService.login({ email, password });
      } catch (err) {
        erroCapturado = err;
      }
    });
  };

  // --- CENÁRIO 1 ---
  test('Cadastro realizado com sucesso para um novo fazendeiro', ({ given, when, then, and }) => {
    dadoNaoExisteFazendeiro(given);
    quandoSolicitarCadastro(when);

    then('o cadastro deve ser realizado com sucesso', () => {
      expect(erroCapturado).toBeNull();
      expect(resultado).toBeDefined();
      expect(resultado.email).toBe('joao@fazenda.com');
      expect(resultado.role).toBe('FAZENDEIRO');
    });

    and(/^a senha armazenada deve ser um hash criptografado diferente de "(.*)"$/, (senhaPura) => {
      const salvoNoBanco = bancoFazendeiros.find((f) => f.email === 'joao@fazenda.com');
      expect(salvoNoBanco.password_hash).toBeDefined();
      expect(salvoNoBanco.password_hash).not.toBe(senhaPura);
    });
  });

  // --- CENÁRIO 2 ---
  test('Recusa de cadastro com email duplicado', ({ given, when, then }) => {
    dadoJaExisteFazendeiro(given);
    quandoSolicitarCadastro(when);

    then(/^o cadastro deve ser recusado com a mensagem "(.*)"$/, (mensagemEsperada) => {
      expect(resultado).toBeNull();
      expect(erroCapturado).not.toBeNull();
      expect(erroCapturado.message).toBe(mensagemEsperada);
    });
  });

  // --- CENÁRIO 3 ---
  test('Login realizado com sucesso com credenciais válidas', ({ given, when, then, and }) => {
    dadoJaExisteFazendeiro(given);
    quandoTentarLogin(when);

    then('o login deve ser aprovado', () => {
      expect(erroCapturado).toBeNull();
      expect(resultado).toBeDefined();
      expect(resultado.usuario.email).toBe('carlos@fazenda.com');
    });

    and('um token JWT deve ser retornado', () => {
      expect(typeof resultado.token).toBe('string');
      expect(resultado.token.split('.')).toHaveLength(3); // Estrutura header.payload.signature
    });
  });

  // --- CENÁRIO 4 ---
  test('Recusa de login com senha incorreta', ({ given, when, then }) => {
    dadoJaExisteFazendeiro(given);
    quandoTentarLogin(when);

    then(/^o login deve ser recusado com a mensagem "(.*)"$/, (mensagemEsperada) => {
      expect(resultado).toBeNull();
      expect(erroCapturado).not.toBeNull();
      expect(erroCapturado.message).toBe(mensagemEsperada);
    });
  });
});