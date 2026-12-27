const express = require('express');
const fs = require('node:fs');
const path = require('node:path');

const app = express();
app.engine('html', (file, options, callback) => callback(null, fs.readFileSync(file, 'utf8').replace('{{title}}', options.title ?? 'Home')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');

app.get('/', (req, res) => res.render('index'));
app.get('/about', (req, res) => res.render('index', { title: 'About' }));
app.get('/status', (req, res) => {
  res.end('ok');
  res.render('index');
});
app.get('/users/:id', (req, res) => res.json({ id: req.params.id }));
app.use((err, req, res, next) => {
  console.log('error handler:', err.code);
  next(err);
});
app.listen(process.env.PORT ?? 3000, '0.0.0.0');
