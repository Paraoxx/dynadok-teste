# Guia para inicialização do projeto

Este guia detalha os passos necessários para configurar, iniciar e testar a aplicação utilizando Git e Docker Compose.

# Primeiros Passos: Clonar e Iniciar o Projeto

### Passo 1: Clonar o Repositório:

Abra o seu terminal e clone o projeto do GitHub para a sua máquina local:

git clone https://github.com/Paraoxx/cliente-dynadok.git

Em seguida, entre no diretório do projeto:

cd cliente-dynadok

### Passo 2: Instalação de Dependências e Preparação

O projeto utiliza o Node.js/TypeScript. Antes de iniciar os contêineres, garanta que as dependências locais estejam instaladas:

npm install

### Passo 3: Certifique-se de ter Docker e Docker Compose

Antes de iniciar, verifique se você possui Docker e Docker Compose instalados em sua máquina. Eles serão utilizados para subir os serviços do projeto.

### Passo 4: Subir os Serviços de Infraestrutura (MongoDB, Redis e RabbitMQ)

O projeto depende de serviços de infraestrutura. Para iniciá-los, abra um terminal na raiz do projeto e execute o seguinte comando:

docker compose up

Para conferir se os serviços estão rodando corretamente, utilize:

docker-compose ps

### Passo 5: Suba a Aplicação

Com os serviços rodando, abra outro terminal na raiz do projeto e execute o app para inicialização da aplicação:

docker compose up app

A aplicação ficará disponível em http://localhost:3000.

Enquanto o servidor estiver rodando, você pode abrir outro terminal para acompanhar os logs com:

docker logs -f project-app-1

### Passo 6: Endpoints Disponíveis

Todos os endpoints aceitam e retornam JSON. Exemplos utilizando PowerShell:

Cadastrar cliente:

Invoke-RestMethod -Uri http://localhost:3000/clientes -Method POST -ContentType "application/json" -Body '{"nome":"Bruno Silva","email":"bruno@test.com","telefone":"123456789"}'

Listar todos os clientes:

Invoke-RestMethod -Uri http://localhost:3000/clientes -Method GET

Consultar cliente por ID:

Invoke-RestMethod -Uri http://localhost:3000/clientes/copie-aqui-id-cliente -Method GET

Substitua {ID_DO_CLIENTE} pelo ID retornado ao cadastrar ou listar clientes.

Atualizar cliente:

Invoke-RestMethod -Uri http://localhost:3000/clientes/copie-aqui-id-cliente -Method PATCH -ContentType "application/json" -Body '{"nome":"Novo Nome","email":"novo@email.com"}'

### Passo 7: Rodando os Testes Unitários

O projeto possui testes unitários para repositórios e casos de uso utilizando Jest e mocks.

Para executar os testes:

npm test

# Resolução de Erro de Teste: Se ao rodar npm test o sistema acusar falta de dependências relacionadas ao Jest ou TypeScript, execute o seguinte comando para instalá-las corretamente:

npm install --save-dev jest ts-jest @types/jest

Os testes cobrem criação, consulta, atualização e listagem de clientes. Como utilizam mocks, não é necessário parar os serviços Docker.

### Passo 8: Estrutura do Projeto

Abaixo está a arquitetura do projeto seguindo um padrão Domain-Driven Design (DDD) com inspiração em Clean Architecture:

Caminho                        | Descrição
--------------------------------|--------------------------------------------------------------
src/domain/                     | Entidades e Interfaces - Onde estão as entidades principais e definições de contratos (BaseEntity.ts, Cliente.ts)
src/repositories/               | Acesso a Dados - Responsável pela lógica de acesso ao MongoDB (BaseRepository.ts, ClienteRepository.ts)
src/usecases/                   | Regras de Negócio - Contém a lógica de aplicação e regras de negócio (ClienteUseCase.ts)
src/controllers/                | Camada de Interface - Lógica de recebimento de requests e envio de responses (ClienteController.ts)
src/infrastructure/             | Configuração de Serviços - Conexão e configuração com serviços externos
src/infrastructure/cache/       | Cache - Conexão com Redis (RedisClient.ts)
src/infrastructure/database/    | Banco de Dados - Configuração do cliente MongoDB (MongoClient.ts)
src/infrastructure/messaging/   | Mensageria - Configuração de Consumer e Producer para o RabbitMQ
src/routes/                     | Roteamento - Definição das rotas HTTP (ClienteRoutes.ts)
src/tests/                      | Testes Unitários - Arquivos de testes unitários (ClienteRepository.test.ts, etc.)
