const app = require('fastify')();

app.addHook('onRequest', async (request, reply) => {
  reply.header('x-on-request', 'ran');
});
app.setErrorHandler((err, request, reply) => {
  reply.code(err.statusCode ?? 500).send({ handledBy: 'setErrorHandler', code: err.code });
});
app.get('/items', async () => [{ id: 'a' }, { id: 'b' }]);
app.get('/items/:id', async (request) => ({ id: request.params.id }));
app.post('/items', async (request) => ({ created: request.body }));
app.listen({ port: Number(process.env.PORT ?? 3000), host: '0.0.0.0' });
