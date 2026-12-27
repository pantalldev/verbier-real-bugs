const Koa = require('koa');
const Router = require('@koa/router').Router ?? require('@koa/router');

const accounts = new Router({ prefix: '/accounts' });
accounts.use(async (ctx, next) => {
  ctx.state.isAccount = true;
  return next();
});
accounts.get('/', (ctx) => { ctx.body = { accounts: ['a', 'b'], isAccount: ctx.state.isAccount ?? false }; });
accounts.get('/:id', (ctx) => { ctx.body = { account: ctx.params.id, isAccount: ctx.state.isAccount ?? false }; });

const users = new Router({ prefix: '/users' });
users.get('/:id', (ctx) => { ctx.body = { user: ctx.params.id, isAccount: ctx.state.isAccount ?? false }; });
users.get('/:id/accounts', (ctx) => { ctx.body = { user: ctx.params.id, accounts: ['a'], isAccount: ctx.state.isAccount ?? false }; });

const root = new Router();
root.use(accounts.routes());
root.use(users.routes());
new Koa().use(root.routes()).listen(process.env.PORT ?? 3000, '0.0.0.0');
