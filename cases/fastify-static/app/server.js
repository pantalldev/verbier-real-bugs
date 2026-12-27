const path = require('node:path');
const app = require('fastify')();

app.register(require('@fastify/static'), { root: path.join(__dirname, 'dist') });
app.setNotFoundHandler((request, reply) => reply.sendFile('index.html'));
app.listen({ port: Number(process.env.PORT ?? 3000), host: '0.0.0.0' });
