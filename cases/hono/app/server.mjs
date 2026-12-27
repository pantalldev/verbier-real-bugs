import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { jsx } from 'hono/jsx';

const products = [
  { id: 1, name: 'Mug', text: 'A plain white mug. Holds a large coffee.' },
  { id: 2, name: 'Lamp', text: 'A desk lamp with a warm light and a long arm.' },
  { id: 3, name: 'Chair', text: 'An oak chair. Comes in one piece.' },
  { id: 4, name: 'Desk', text: 'A wide desk with two drawers.' },
];
const card = (p) => jsx('li', { style: { padding: 12, fontSize: 14 } },
  jsx('h2', { style: { lineHeight: 1.2 } }, p.name),
  jsx('p', { style: { display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } }, p.text));

const app = new Hono();
app.get('/', (c) => {
  const columns = Math.min(Math.max(Number(c.req.query('columns')) || 3, 1), 6);
  return c.html(String(jsx('ul', { style: { '--columns': columns, display: 'grid', gridTemplateColumns: 'repeat(var(--columns), 1fr)' } }, ...products.map(card))));
});
app.get('/products/:id', (c) => {
  const p = products.find((p) => p.id === Number(c.req.param('id')));
  return p ? c.html(String(card(p))) : c.text('Not found', 404);
});
app.get('/api/products', (c) => c.json(products));
serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000), hostname: '0.0.0.0' });
