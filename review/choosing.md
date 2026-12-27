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

# The second set

Searched on 27 December 2026, following [the same rules](README.md#the-second-set). It reached **ten** bugs at the seventeenth app.

| App | Taken | Why, or why not |
|---|---|---|
| Rocket.Chat | [#41701](https://github.com/RocketChat/Rocket.Chat/pull/41701), fixed by #44770 | When two people react to a message, the second notification shows the first one's photo. Skipped before it: #42429 (fails only once the visitor has left, and shows only in the server's log), #38067 (shows only together with later changes), #43674 (tests). |
| Flowise | | No fix names its cause. |
| Langfuse | | #22285 was reversed as a decision, not a mistake. #15984 and #22709 are too large. The others are styling, logging, statistics or builds. |
| ToolJet | | #15716 is too large. #17847 didn't cause what was fixed after it. |
| Trigger.dev | [#4551](https://github.com/triggerdotdev/trigger.dev/pull/4551), fixed by #4878 | A change meant to make deploys faster makes them slower. |
| Lobe Chat | | No fix names its cause. |
| Excalidraw | [#8763](https://github.com/excalidraw/excalidraw/pull/8763), fixed by #9057 | The canvas flickers. |
| Jellyfin Web | [#7917](https://github.com/jellyfin/jellyfin-web/pull/7917), fixed by #8859 | The pause key on some TV remotes stops working. Skipped before it: #5076 (too large), #3073 (types). |
| Insomnia | [#2725](https://github.com/Kong/insomnia/pull/2725), fixed by #4171 | A JSON response sent as plain text is no longer shown as JSON. |
| Bruno | | No fix names its cause. |
| Joplin | [#14599](https://github.com/laurent22/joplin/pull/14599), fixed by #15613 | Tags with letters such as Ö are created again each time they are used. |
| Trilium | | No fix names its cause. |
| PostHog | [#108482](https://github.com/PostHog/posthog/pull/108482), fixed by #109775 | The chart of synced rows never loads. Skipped before it: #76553 (too large), and pull requests that only build on earlier ones. |
| Grafana | | #132710 and #135380 are too large. #134733 was changed as a decision about who may do what. The others are documentation, builds or new features. |
| Novu | [#13347](https://github.com/novuhq/novu/pull/13347), fixed by #13353 | Webhooks can be lost, because nothing waits for them to be sent. |
| Logto | [#8488](https://github.com/logto-io/logto/pull/8488), fixed by #10288 | If taking back an app's access fails halfway, trying again says there is nothing to take back, while the access still works. |
| Misskey | [#8534](https://github.com/misskey-dev/misskey/pull/8534), fixed by #8734 | Reactions from other servers to followers-only notes are refused. |

LibreChat, Homarr and Grist weren't reached.

**The ordinary changes:** Rocket.Chat [#44213](https://github.com/RocketChat/Rocket.Chat/pull/44213), Trigger.dev [#4554](https://github.com/triggerdotdev/trigger.dev/pull/4554), Excalidraw [#8846](https://github.com/excalidraw/excalidraw/pull/8846), Jellyfin Web [#7923](https://github.com/jellyfin/jellyfin-web/pull/7923), Insomnia [#3953](https://github.com/Kong/insomnia/pull/3953), Joplin [#14780](https://github.com/laurent22/joplin/pull/14780), PostHog [#100765](https://github.com/PostHog/posthog/pull/100765), Novu [#13352](https://github.com/novuhq/novu/pull/13352), Logto [#8500](https://github.com/logto-io/logto/pull/8500), Misskey [#8634](https://github.com/misskey-dev/misskey/pull/8634). Passed over: documentation, tests, builds, package updates, tidying that changes nothing for users, styling, and changes over the size limit.
