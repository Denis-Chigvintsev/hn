FROM node:alpine

WORKDIR /backend

COPY package*.json ./

COPY . .

RUN npm install --legacy-peer-deps

CMD ["node", "main.js"]