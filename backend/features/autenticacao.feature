# language: pt
Funcionalidade: Cadastro e Autenticação de Fazendeiros no WebFarm

  Cenário: Cadastro realizado com sucesso para um novo fazendeiro
    Dado que não existe fazendeiro cadastrado com o email "joao@fazenda.com"
    Quando o fazendeiro "João Silva" com CPF "12345678900" solicitar cadastro com email "joao@fazenda.com" e senha "senha123"
    Então o cadastro deve ser realizado com sucesso
    E a senha armazenada deve ser um hash criptografado diferente de "senha123"

  Cenário: Recusa de cadastro com email duplicado
    Dado que já existe um fazendeiro cadastrado com email "maria@fazenda.com" e senha "segredo123"
    Quando o fazendeiro "Maria Oliveira" com CPF "98765432100" solicitar cadastro com email "maria@fazenda.com" e senha "outrasenha"
    Então o cadastro deve ser recusado com a mensagem "E-mail já cadastrado."

  Cenário: Login realizado com sucesso com credenciais válidas
    Dado que já existe um fazendeiro cadastrado com email "carlos@fazenda.com" e senha "minhasenha"
    Quando tentar fazer login com email "carlos@fazenda.com" e senha "minhasenha"
    Então o login deve ser aprovado
    E um token JWT deve ser retornado

  Cenário: Recusa de login com senha incorreta
    Dado que já existe um fazendeiro cadastrado com email "ana@fazenda.com" e senha "senhacorreta"
    Quando tentar fazer login com email "ana@fazenda.com" e senha "senhaerrada"
    Então o login deve ser recusado com a mensagem "Credenciais inválidas."