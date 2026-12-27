const app = require('fastify')();

app.register(require('@fastify/cors'), () => (request, done) => {
  if (request.headers.origin === 'http://example.com') return done(null, { origin: 'http://example.com', methods: 'GET', credentials: true });
  if (request.headers.origin === 'http://sample.com') return done(null, { origin: 'http://sample.com', methods: 'GET,POST' });
  done(null, { origin: false });
});
app.get('/', async () => 'ok');
app.get('/items', async () => [{ id: 1 }, { id: 2 }]);
app.post('/items', async (request) => ({ created: request.body }));
app.listen({ port: Number(process.env.PORT ?? 3000), host: '0.0.0.0' });
