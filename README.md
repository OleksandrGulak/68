🚀 Express + MongoDB у Docker з автооновленням
📦 Опис
Цей проєкт демонструє, як розгорнути Node.js/Express-додаток із MongoDB у Docker-контейнерах з підтримкою автоматичного оновлення коду через nodemon. Ідеально підходить для локальної розробки, тестування API та командної роботи.

🧰 Технології
- Node.js (ESM)
- Express.js
- MongoDB
- Docker + Docker Compose
- Nodemon (з --legacy-watch для Windows/WSL2)

📁 Структура проєкту
```
project/
├── src/
│   └── app.mjs
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── README.md
```


⚙️ Швидкий старт
1. Клонувати репозиторій
git clone https://github.com/OleksandrGulak/68.git
cd your-repo


2. Запустити Docker
docker compose up --build


Express-додаток буде доступний на http://localhost:3000


🐳 Dockerfile
FROM node:lts
WORKDIR /app
COPY package*.json ./
RUN npm install
RUN npm install -g nodemon
COPY . .
CMD ["nodemon", "--legacy-watch", "src/app.mjs"]


--legacy-watch забезпечує стабільне автооновлення на Windows/WSL2


🧩 docker-compose.yml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - MONGODB_URI=mongodb://root:example@mongo:27017/admin

  mongo:
    image: mongo
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=root
      - MONGO_INITDB_ROOT_PASSWORD=example



📂 .dockerignore
node_modules
npm-debug.log
Dockerfile
docker-compose.yml



🔄 Автооновлення
- Зміни у src/app.mjs автоматично перезапускають сервер
- У логах має з’являтися:
[nodemon] restarting due to changes...



🧪 Тестування
- Відкрий http://localhost:3000
- Змініть текст у app.mjs, збережи — сторінка має оновитися після перезавантаження
