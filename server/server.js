// server/server.js
const jsonServer = require('json-server');
const auth = require('json-server-auth');

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Прив'язуємо базу даних до сервера для авторизації
server.db = router.db;

server.use(middlewares);
server.use(auth); // Додаємо json-server-auth
server.use(router);

const port = 3000;
server.listen(port, () => {
    console.log(`JSON Server is running on port ${port}`);
});