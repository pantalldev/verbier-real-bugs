# How the ten were chosen

Projects are in the order fixed in the rules. Issues were found by searching for "regression" on 27 December 2026.

| Project | Taken | Why, or why skipped |
|---|---|---|
| hono | [#5694](https://github.com/honojs/hono/issues/5694) | Newest that says what worked ("before v4.3.0"). Newer ones name no working release, or are about types. |
| express | [#7560](https://github.com/expressjs/express/issues/7560) | "Since 5.0". Crashes on a request, not at startup. |
| fastify | [#7231](https://github.com/fastify/fastify/issues/7231) | 5.8.5 to 5.9.0. #7396 is newer, but only a server's own log shows it. |
| koa | | #1158 needs New Relic. Nothing else names a release that broke. |
| h3 | [#1510](https://github.com/h3js/h3/issues/1510) | 1.15.11 to 2.0.1-rc.25. The 1.x app runs unchanged on both. |
| serve-static, send, body-parser | | No report names both releases. |
| qs | [#558](https://github.com/ljharb/qs/issues/558) | 6.15.0 to 6.15.2. Several people were affected, but the maintainer meant the change, and one reporter later agreed their query was malformed. It still fits the rules. |
| http-proxy-middleware | | Types only. |
| multer, cors | | No report names both releases. |
| compression | | #296 has no way to reproduce it, and its reporter says so. #11 (1.0.3 to 1.0.4) didn't show up when set up as described; others in the thread couldn't reproduce it on Linux either. |
| express-session | [#648](https://github.com/expressjs/session/issues/648) | 1.16.0, which worked in the release before, 1.15.6. |
| fastify-static | [#625](https://github.com/fastify/fastify-static/issues/625) | 10.1.7 to 10.1.8. |
| fastify-cors | [#291](https://github.com/fastify/fastify-cors/issues/291) | 8.x to 9.x: 8.5.0 to 9.0.0. |
| koa bodyparser, koa static | | No reports. |
| koa router | [#211](https://github.com/koajs/router/issues/211) | The reporter says 11 to 14 worked and 15 broke. Checked here, 14.0.0 was already broken, so the older release is 13.1.1. |
| router | | #204 names no working release. |
| path-to-regexp | [#430](https://github.com/pillarjs/path-to-regexp/issues/430) | 8.3.0 to 8.4.0, inside Express 5. The tenth. |

Nothing had been run through Verbier when this was written.
