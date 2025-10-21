FROM node:18

WORKDIR /usr/src/app

# Copiar package.json primeiro
COPY package*.json ./

# Instalar dependências INCLUINDO @nestjs/cli
RUN npm install
RUN npm install @nestjs/cli

# Copiar código fonte
COPY . .

EXPOSE 3001

CMD ["npx", "nest", "start", "--watch"]
