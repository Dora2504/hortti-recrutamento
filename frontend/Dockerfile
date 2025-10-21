FROM node:18

WORKDIR /usr/src/app

# Copiar package.json primeiro
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar código fonte
COPY . .

EXPOSE 3000

CMD ["npx", "next", "dev", "-p", "3000"]
