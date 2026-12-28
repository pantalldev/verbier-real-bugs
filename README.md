# Would Verbier have caught it?

Ten bugs that shipped in real releases of Node web libraries, and whether [Verbier](https://github.com/pantalldev/verbier) finds each one before release. [The rules](#rules) were published before any of the bugs were looked for, and the requests before anything was run.

**Result of the first run: ordinary requests caught 5 of 10. Adding requests Claude wrote for each change caught 6 of 10.** Comparing each older release with itself gave no false differences. This is the score. Verbier was fixed afterwards, and [a repeat](#after-the-fixes) shows what that changed.

| Release | What broke | Ordinary | With "Test it harder" | Blocked, or shown to a person |
|---|---|---|---|---|
| [express 5.0.0](https://github.com/expressjs/express/issues/7560) | One request crashes the whole server | **Caught** | **Caught** | Blocked |
| [hono 4.3.0](https://github.com/honojs/hono/issues/5694) | Page layout values gain a stray "px" | **Caught** | **Caught** | Shown |
| [fastify-static 10.1.8](https://github.com/fastify/fastify-static/issues/625) | A page comes back empty | **Caught** | **Caught** | Shown |
| [koa router 15.0.0](https://github.com/koajs/router/issues/211) | Code for one section runs on another | **Caught** | **Caught** | Shown |
| [path-to-regexp 8.4.0](https://github.com/pillarjs/path-to-regexp/issues/430) | The app sees half of the address | **Caught** | **Caught** | Shown |
| [qs 6.15.2](https://github.com/ljharb/qs/issues/558) | A mistyped filter is read differently, so results are empty | Missed | **Caught** | Blocked |
| [fastify 5.9.0](https://github.com/fastify/fastify/issues/7231) | Long addresses skip the app's own headers and error handling | Missed | Missed, close | Blocked |
| [h3 2.0.1-rc.25](https://github.com/h3js/h3/issues/1510) | Status and headers set in a stream are lost | Missed, close | Missed, close | Blocked, for something else |
| [express-session 1.16.0](https://github.com/expressjs/session/issues/648) | A visitor's second visit fails | Missed | Missed | |
| [fastify-cors 9.0.0](https://github.com/fastify/fastify-cors/issues/291) | A caching header is missing | Missed | Missed | |

**The code review is measured separately.** Claude's reading of each change [found 4 of 9 other bugs](review/), with no serious false alarm on 9 ordinary changes. On a second set, that same version found 2 of 10. The review has been changed since, and the new version has no score.

## Why four were missed

This describes Verbier as it was in the first run.

- **fastify.** Claude's requests hit the exact address that triggers it, and Verbier blocked the release because a 404 became a 414. The complaint is about the headers and error handling that were skipped, and the report doesn't show those.
- **h3.** Verbier noticed that the right page had changed, then showed a difference with nothing in it. It doesn't say what changed when one successful status (201) turns into another (200). That is a fault in Verbier.
- **express-session.** Verbier doesn't keep cookies between requests, so every visit looked like a first visit. Claude did write second visits, with a placeholder where the cookie should go.
- **fastify-cors.** Verbier compares the status and content of a reply, and not its headers, so it could not have seen this.

So three of the four are things Verbier doesn't look at, and no set of requests would have helped. "Test it harder" added one bug in ten.

## After the fixes

Verbier now keeps cookies, compares headers and says when one successful status turns into another. The same ten were run again with the same requests, unedited. **This checks the fixes and is not a new score**, because they were written knowing these bugs. A new score needs new bugs.

| Missed the first time | Ordinary | With "Test it harder" | What it shows now |
|---|---|---|---|
| express-session | **Caught** | **Caught** | Second visits fail with a server error. Blocked. |
| h3 | **Caught** | **Caught** | Status 201 becomes 200, and the header is missing. Shown. |
| fastify-cors | **Caught** | **Caught** | The `Vary` header is missing. Shown. |
| fastify | Missed | **Caught** | The app's own header is missing on the refused requests. Blocked, for the 414. |

The other six came out as before: qs is still missed by ordinary requests. Comparing each older release with itself still gave no differences.

There were two repeats. [The first](https://github.com/pantalldev/verbier-real-bugs/actions/runs/52140953387) already showed all four, but listed every header separately and reported JSON that merely named its encoding. Both were tidied up before [the second](https://github.com/pantalldev/verbier-real-bugs/actions/runs/52141299987), which is saved in `results/after-fixes/`.

## What to keep in mind

- Six out of ten is not a promise. See [what this can't show](#what-this-cant-show).
- The apps are small and return the affected value in their replies. In a large app the same bug could be buried, or not show at all.
- The setups contain the feature that broke. One route in the express app replies twice, as in the report.
- In the first run, four of the six catches were only shown to a person, not blocked. Someone still has to recognise the difference as wrong.
- Reports can be noisy. The express crash was listed as 25 separate differences in the aimed run, and qs as 19.
- The qs maintainer meant that change. It is counted because it fits the rules.

[The first run](https://github.com/pantalldev/verbier-real-bugs/actions/runs/52139757849) has the full log, `results/first-run/` has everything Verbier reported, and [choosing.md](choosing.md) says why each project was taken or skipped.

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
