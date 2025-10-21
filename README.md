#  Cantinho Verde - Sistema de Gestão de Produtos

Sistema para gestão de produtos do **Cantinho Verde** com backend em **NestJS**, frontend em **Next.js** e autenticação **JWT**.

---

##  Status do Projeto

**Implementação Parcial**  
O sistema possui funcionalidades básicas operacionais, mas algumas features não foram completamente implementadas devido a dificuldades técnicas.

---

##  Funcionalidades Implementadas

###  Funcionalidades Completas
- Backend API com **NestJS** e **TypeORM**
- Banco de Dados **PostgreSQL** com dados iniciais
- Estrutura de **Autenticação JWT (base)**
- **Containerização** com Docker Compose
- **Listagem de Produtos** com endpoints REST
- **Documentação completa** do projeto

###  Funcionalidades Parciais ou Pendentes
- **Frontend React/Next.js** - Estrutura básica criada, mas interface não finalizada  
- **Upload de Imagens** - Estrutura preparada mas não implementada  
- **Operações CRUD Completas** - Create, Update parcialmente implementados  
- **Filtros e Ordenação** - Backend preparado, frontend não implementado  
- **Autenticação Frontend** - Sistema de login não integrado com interface  

---

##  Tecnologias Utilizadas

### Backend
- NestJS 11  
- TypeScript  
- TypeORM  
- PostgreSQL  
- JWT Authentication  
- Docker  

### Frontend
- Next.js 14  
- TypeScript  
- Tailwind CSS  
- React  

---

##  Como Executar

### Pré-requisitos
- **Docker** e **Docker Compose** instalados

### Execução com Docker
```bash
# Clone o repositório
git clone <seu-repositorio>
cd hortti-recrutamento

# Execute com Docker
docker-compose up --build
```

**URLs de acesso:**
- Frontend: [http://localhost:3000](http://localhost:3000) (estrutura básica)
- Backend API: [http://localhost:3001](http://localhost:3001)
- PostgreSQL: `localhost:5432`

### Testar Backend
```bash
# Listar produtos
curl http://localhost:3001/products

# Testar autenticação
curl -X POST http://localhost:3001/auth/login   -H "Content-Type: application/json"   -d '{"username":"admin","password":"admin123"}'
```

---

##  Autenticação

Credenciais de teste:
- **Usuário:** admin  
- **Senha:** admin123  

---

##  Endpoints da API

### Produtos
- `GET /products` - Listar todos os produtos  
- `GET /products/:id` - Buscar produto por ID  
- `POST /products` - Criar produto (**JWT required**)  
- `PUT /products/:id` - Atualizar produto (**JWT required**)  
- `DELETE /products/:id` - Excluir produto (**JWT required**)  

### Autenticação
- `POST /auth/login` - Fazer login  
- `POST /auth/register` - Registrar usuário  

---

##  Estrutura do Banco

**Tabela:** `product`  
Campos: `id, name, category, price, stock, volume, weight, imageUrl, createdAt`

**Tabela:** `users`  
Campos: `id, username, password, createdAt`

---

##  Dificuldades Encontradas

### 1. Problemas com Docker e Dependências
- Erro **"nest: not found"** – dependências do NestJS não instalando corretamente nos containers  
- **Cache do Docker** – builds usando cache antigo mesmo com `--no-cache`  
- **Conflito de Portas** – PostgreSQL local conflitando com container  

### 2. Configuração do NestJS
- **TypeORM** – problemas de configuração com PostgreSQL em container  
- **Módulos de Autenticação** – dependências circulares e configuração JWT  
- **Estrutura de Projeto** – ausência de arquivos de configuração essenciais (`tsconfig.json`, `nest-cli.json`)  

### 3. Integração Frontend-Backend
- **CORS** – problemas de comunicação entre frontend e backend  
- **Tipos TypeScript** – incompatibilidade entre definições de tipos  
- **Gestão de Estado** – autenticação e dados não sincronizados  

### 4. Tempo e Complexidade
- **Curto Prazo** – implementação completa demandaria mais tempo  
- **Configurações Específicas** – cada ambiente requer ajustes personalizados  
- **Dependências Aninhadas** – problemas com versões de pacotes  

---

##  O que Funcionou

- ✅ **Containerização** – Docker Compose funcionando  
- ✅ **Banco de Dados** – PostgreSQL com dados iniciais  
- ✅ **API Básica** – endpoints GET funcionando  
- ✅ **Autenticação JWT** – configurada corretamente  
- ✅ **Documentação Completa** – README e guias atualizados  

---

##  Próximos Passos para Completar

### Finalizar Frontend
- Implementar componentes React para CRUD  
- Integrar autenticação JWT  
- Desenvolver interface com Tailwind CSS  

### Completar Backend
- Finalizar upload de imagens  
- Implementar validações completas  
- Adicionar tratamento de erros  

### Integração
- Configurar CORS corretamente  
- Sincronizar tipos TypeScript  
- Implementar refresh token  

---

## 🤖 Uso de IA no Desenvolvimento

A IA foi utilizada para:
- Geração de **código boilerplate**
- **Resolução de problemas** de configuração
- **Sugestões de arquitetura**
- **Documentação**

**Principais prompts:** estrutura Docker, configuração NestJS, resolução de erros de dependência.

---

## 👥 Desenvolvimento

```bash
# Branch de entrega
git checkout -b submission/main

# Commits realizados:
feat: setup initial project structure
fix: resolve docker dependency issues
docs: add comprehensive documentation
```