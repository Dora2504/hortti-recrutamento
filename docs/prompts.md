#  Histórico de Prompts —

Este documento registra os prompts utilizados com a IA para auxiliar no desenvolvimento do sistema de gestão de produtos , incluindo backend em **NestJS**, frontend em **Next.js**, banco de dados **PostgreSQL** e autenticação **JWT**.

---

## Etapa 1 — Planejamento e Arquitetura Inicial

**Prompt 1:**
> Quero criar um sistema  para gestão de produtos de um hortifruti.  
> O backend será em NestJS, o frontend em Next.js e o banco de dados PostgreSQL.  
> Gera uma arquitetura básica para eu começar o projeto com Docker e autenticação JWT.

**Resposta esperada da IA:**
> Estrutura de pastas, dependências iniciais (NestJS, TypeORM, PostgreSQL, JWT), e `docker-compose.yml` com os três serviços.

---

**Prompt 2:**
> Crie um modelo de entidade `Product` com campos: id, name, category, price, stock, volume, weight, imageUrl, createdAt.  
> Gere também o repositório e o serviço no padrão NestJS.

**Prompt 3:**
> Configure o TypeORM para conectar com o PostgreSQL rodando no container.  
> Mostre o `app.module.ts` completo com a importação do módulo do banco.

---

## Etapa 2 — Backend e Autenticação

**Prompt 4:**
> Adicione um sistema de autenticação JWT no NestJS com rotas `/auth/login` e `/auth/register`.  
> O usuário deve ter `id`, `username`, `password` e `createdAt`.

**Prompt 5:**
> Mostre como criar um guard JWT e proteger as rotas `/products` de criação, edição e exclusão.

**Prompt 6:**
> Estou recebendo o erro `Error: Nest can't resolve dependencies of the AuthService`.  
> Me ajuda a corrigir isso sem quebrar o módulo.

---

## Etapa 3 — Docker e Deploy Local

**Prompt 7:**
> Gera um `docker-compose.yml` que levante três containers:  
> - API NestJS  
> - PostgreSQL  
> - pgAdmin (para gerenciar o banco)  
> Inclua volumes e variáveis de ambiente.

**Prompt 8:**
> Estou recebendo o erro “nest: not found” ao rodar dentro do container.  
> Como posso corrigir isso?

**Prompt 9:**
> O Docker está usando cache antigo mesmo com `--no-cache`.  
> Como forçar o rebuild completo?

---

##  Etapa 4 — Frontend com Next.js

**Prompt 10:**
> Quero criar o frontend com Next.js e Tailwind CSS.  
> Crie a estrutura inicial do projeto e uma página `/products` que consome os dados da API.

**Prompt 11:**
> O backend roda em `localhost:3001` e o frontend em `localhost:3000`.  
> Estou com erro de CORS, como resolver isso no NestJS?

**Prompt 12:**
> Gere um componente de listagem de produtos com Tailwind e integração via `fetch` para `/products`.

---

##  Etapa 5 — Integração Frontend + Backend

**Prompt 13:**
> Como posso enviar o token JWT do login do frontend para o backend?  
> Quero armazenar o token de forma segura e enviar nas requisições protegidas.

**Prompt 14:**
> Gere o hook `useAuth` em React para controlar login, logout e persistência do token.

**Prompt 15:**
> Crie um modal simples de “Adicionar Produto” com campos e submit para o endpoint `/products`.

---

##  Etapa 6 — Testes e Documentação

**Prompt 16:**
> Como posso testar a API do NestJS via `curl` para confirmar que os endpoints funcionam?

**Prompt 17:**
> Gere um exemplo de README.md completo com instruções de execução, endpoints e dificuldades encontradas.

**Prompt 18:**
> Quero adicionar uma seção "Uso de IA no Desenvolvimento" no README.  
> Crie um texto descrevendo como a IA ajudou em geração de código, resolução de bugs e documentação.

---

##  Etapa 7 — Problemas Técnicos

**Prompt 19:**
> Estou com erro de conexão entre o NestJS e o banco no Docker:  
> `Error: connect ECONNREFUSED 127.0.0.1:5432`.  
> Como resolver?

**Prompt 20:**
> TypeScript está reclamando dos tipos retornados pelo backend.  
> Me mostra como posso gerar automaticamente os tipos no frontend.

**Prompt 21:**
> As portas do PostgreSQL local estão conflitando com o container.  
> Qual a melhor forma de alterar isso no docker-compose?

---

##  Etapa 8 — Conclusão e Refinamento

**Prompt 22:**
> Gere uma lista dos próximos passos que faltam para completar o projeto, incluindo frontend e backend.

**Prompt 23:**
> Resuma o que funcionou bem e o que precisa ser ajustado no sistema.

**Prompt 24:**
> Gera um README final e detalhado do projeto Cantinho Verde com todas as informações técnicas, status, dificuldades e próximos passos.

---

##  Observações

Os prompts acima foram utilizados para:
- Estruturar o projeto fullstack (NestJS + Next.js)
- Resolver erros de dependência e integração
- Gerar código boilerplate
- Criar documentação e guias de execução
- Analisar e refinar a arquitetura

---

