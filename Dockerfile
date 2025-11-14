FROM node:lts

WORKDIR /app

COPY package*.json ./
RUN npm install

# Встановлюємо nodemon глобально
RUN npm install -g nodemon

COPY . .

CMD ["nodemon", "--legacy-watch", "src/app.mjs"]