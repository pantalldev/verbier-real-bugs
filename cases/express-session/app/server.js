const express = require('express');
const session = require('express-session');

class Store extends session.Store {
  sessions = new Map();
  get(id, done) { done(null, this.sessions.get(id)); }
  set(id, value, done) { this.sessions.set(id, value); done?.(); }
  destroy(id, done) { this.sessions.delete(id); done?.(); }
}

const app = express();
app.use(express.json());
app.use(session({ secret: 'local', resave: false, saveUninitialized: false, store: new Store() }));
app.get('/', (req, res) => res.json({ items: req.session.items ?? [] }));
app.post('/cart', (req, res) => {
  req.session.items = [...(req.session.items ?? []), req.body.item];
  res.json({ items: req.session.items });
});
app.listen(process.env.PORT ?? 3000, '0.0.0.0');
