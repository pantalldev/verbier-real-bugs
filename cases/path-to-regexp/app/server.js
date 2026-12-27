const express = require('express');

const app = express();
app.use('{*path}', (req, res, next) => {
  req.area = req.baseUrl;
  next();
});
app.get('/status', (req, res) => res.json({ ok: true }));
app.get('/orders', (req, res) => res.json({ area: req.area, orders: [1, 2] }));
app.get('/orders/:id', (req, res) => res.json({ area: req.area, order: req.params.id }));
app.get('/admin/users/:id', (req, res) => res.json({ area: req.area, user: req.params.id }));
app.listen(process.env.PORT ?? 3000, '0.0.0.0');
