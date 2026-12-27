const http = require('node:http');
const qs = require('qs');

const costs = [
  { service: 'storage', env: 'Prod', day: '2025-02-01', cost: 12 },
  { service: 'storage', env: 'Test', day: '2025-02-02', cost: 3 },
  { service: 'compute', env: 'Prod', day: '2025-02-02', cost: 40 },
  { service: 'compute', env: 'Test', day: '2025-02-03', cost: 9 },
];
http.createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost'), query = qs.parse(url.search.slice(1));
  const reply = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));
  if (url.pathname !== '/costs') return reply(404, { error: 'Not found' });
  const filters = query.filters && typeof query.filters === 'object' ? query.filters : {};
  const rows = costs.filter((c) => (!query.startDate || c.day >= query.startDate) && Object.entries(filters).every(([k, v]) => [v].flat().includes(c[k])));
  const by = [query.groupBy ?? []].flat();
  const groups = {};
  for (const row of rows) { const key = by.map((b) => row[b]).join('/') || 'all'; groups[key] = (groups[key] ?? 0) + row.cost; }
  reply(200, { query, groups });
}).listen(process.env.PORT ?? 3000, '0.0.0.0');
