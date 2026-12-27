# Would Verbier have caught it?

Ten bugs that shipped in real releases of Node web libraries, and whether [Verbier](https://github.com/pantalldev/verbier) finds each one before release. The rules below were published before any of the bugs were looked for. Results will follow here, whatever they are.

## Rules

**Choosing the bugs**

1. Go down this list in order, taking at most one bug from each project, until there are ten: `honojs/hono`, `expressjs/express`, `fastify/fastify`, `koajs/koa`, `h3js/h3`, `expressjs/serve-static`, `pillarjs/send`, `expressjs/body-parser`, `ljharb/qs`, `chimurai/http-proxy-middleware`, `expressjs/multer`, `expressjs/cors`, `expressjs/compression`, `expressjs/session`, `fastify/fastify-static`, `fastify/fastify-cors`, `koajs/bodyparser`, `koajs/static`, `koajs/router`, `pillarjs/router`, `pillarjs/path-to-regexp`, `lukeed/polka`, `lukeed/sirv`, `helmetjs/helmet`, `express-validator/express-validator`, `expressjs/method-override`, `dougmoscrop/serverless-http`, `jshttp/cookie`, `jshttp/negotiator`, `jshttp/content-disposition`.
2. In each project, search its issues for "regression" and read them newest first, up to 30. Take the first one that fits all of these:
   - It names a release that broke something, and a release where it worked. Both are on npm.
   - A person using the server over HTTP would get a different reply. Types, build errors, speed, memory and crashes at startup don't count.
   - It can be shown with one server, no internet and no second service, on Node 22 in Linux.
   - Triggering it directly shows the bug in the newer release and not in the older one.
3. A project with no such issue is skipped, and the reason is listed. Nothing is dropped after its test has run.

**Setting up each one**

4. The app is the reporter's own example, or the smallest server that does what they describe. It is the same for both releases, and only the library's version changes. It holds no hint that anything is wrong.
5. The ordinary requests are written by Claude from the app alone. It doesn't see the library's change, and isn't told about a bug.
6. The aimed requests are written by "Test it harder" from the app, the library's source and what changed between the two releases. The instructions it uses were [fixed earlier](https://github.com/pantalldev/verbier/commit/14cce10a12c179ea1b3199b38c2f107e8b28bfbd). It isn't told about a bug.
7. Both sets are made once, not edited, and published before the first run.

**Judging**

8. Each bug is run with the ordinary requests, and again with the aimed ones added. The older release is also compared with itself, which should show nothing.
9. *Caught* means a reported difference shows the reported symptom. A difference with another cause, or one that only comes close, is *missed*. Whether Verbier blocked the release or only showed the difference is listed separately.
10. The first run counts. If a setup turns out to be broken, that is stated along with what was changed.

## What this can't show

The person choosing and judging is Claude, working for Verbier's author, and knows each bug. These are bugs somebody noticed and reported as a regression, in small apps that use the broken feature. A rate from ten of them is a rough guide, not a promise about other software.
