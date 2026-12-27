# How the bugs were chosen

Searched on 27 December 2026, following [the rules](README.md#rules). The list ran out at **nine** bugs, not ten.

| App | Taken | Why, or why not |
|---|---|---|
| Ghost | | The newest cause that fits otherwise (#31079) is too large: 39 files, 888 lines. The others are tooling or too large. |
| Outline | [#1954](https://github.com/outline/outline/pull/1954), fixed by #2985 | With no list of allowed domains, self-hosted installs refuse every new user. The newer one (#14993) is too large. |
| Uptime Kuma | [#3119](https://github.com/louislam/uptime-kuma/pull/3119), fixed by #3727 | The chosen way of sending the OAuth2 client credentials is ignored. #8030 is too large. |
| Umami | | No fix names its cause. |
| Directus | [#25245](https://github.com/directus/directus/pull/25245), fixed by #25294 | An empty filter value turns into an empty text, which breaks system filters. Skipped before it: #26248 and #26675 (too large), #26936 (types). |
| Strapi | [#22139](https://github.com/strapi/strapi/pull/22139), fixed by #27785 | A select with nothing chosen shows two placeholders at once: "SelectChoose here". |
| Payload | [#16819](https://github.com/payloadcms/payload/pull/16819), fixed by #17222 | Fields inside a hidden row, collapsible or group vanish from the form's state. #17634 is too large. |
| Medusa | | The one that fits otherwise (#17588) only shows when code is reloaded during development. |
| n8n | | The causes are too large, or in test features not announced to users. |
| NocoDB | | No fix names its cause. |
| Actual | [#8017](https://github.com/actualbudget/actual/pull/8017), fixed by #8111 | Bank sync never finishes: a saved change waits for another that waits for it. |
| Immich | [#27139](https://github.com/immich-app/immich/pull/27139), fixed by #27354 | Dismissing finished uploads lowers the totals. The newer one's cause (#25212) is too large. |
| Cal.com | | No fix names its cause. |
| Twenty | | The causes are too large, or named only as background. |
| Documenso | | Styling. |
| Formbricks | | Too large, or test setup. |
| Budibase | | #19128 shows only together with a later change. #17983 is placement on the page. The fix for #17890 doesn't say what failed. |
| Hoppscotch | [#5800](https://github.com/hoppscotch/hoppscotch/pull/5800), fixed by #5874 | After a script fails, its error keeps coming back even once the script is fixed. |
| Wiki.js | | No fix names its cause. |
| Karakeep | [#2442](https://github.com/karakeep-app/karakeep/pull/2442), fixed by #3287 | Reading text from an image that has none is reported as a failure. |

## The ordinary changes

The next one merged in each app that fits: Outline [#1969](https://github.com/outline/outline/pull/1969), Uptime Kuma [#3451](https://github.com/louislam/uptime-kuma/pull/3451), Directus [#25241](https://github.com/directus/directus/pull/25241), Strapi [#21991](https://github.com/strapi/strapi/pull/21991), Payload [#16923](https://github.com/payloadcms/payload/pull/16923), Actual [#8079](https://github.com/actualbudget/actual/pull/8079), Immich [#26980](https://github.com/immich-app/immich/pull/26980), Hoppscotch [#5782](https://github.com/hoppscotch/hoppscotch/pull/5782), Karakeep [#2449](https://github.com/karakeep-app/karakeep/pull/2449). Documentation, updates of packages, example apps and changes over the size limit were passed over.
