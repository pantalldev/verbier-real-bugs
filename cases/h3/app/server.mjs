import { createServer } from 'node:http';
import { createApp, defineEventHandler, getQuery, setResponseHeader, setResponseStatus, toNodeListener } from 'h3';

const app = createApp();
app.use('/hello', defineEventHandler((event) => ({ hello: getQuery(event).name ?? 'world' })));
app.use('/stream', defineEventHandler((event) => ReadableStream.from((async function* () {
  setResponseStatus(event, 201);
  setResponseHeader(event, 'hello', 'world');
  yield 'Hello World';
})())));
createServer(toNodeListener(app)).listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
