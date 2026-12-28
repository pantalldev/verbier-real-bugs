# Would the code review have found it?

Verbier has Claude read every change before it is released. This measures how often that reading finds a bug that really shipped, and how often it raises an alarm over a change that was fine.

[The rules](#rules) were published before any of the bugs were looked for, and [the changes](choosing.md) before any review was run.

**Result of the first run: it found 4 of 9 bugs, and came close on 2 more. On 9 ordinary changes it raised no serious false alarm.**

| Change | What broke | Review | Rated |
|---|---|---|---|
| [Actual #8017](https://github.com/actualbudget/actual/pull/8017) | Bank sync never finishes | **Found** | Serious |
| [Immich #27139](https://github.com/immich-app/immich/pull/27139) | Finished uploads lower the totals | **Found** | Serious |
| [Directus #25245](https://github.com/directus/directus/pull/25245) | Empty filter values become text | **Found** | Serious |
| [Uptime Kuma #3119](https://github.com/louislam/uptime-kuma/pull/3119) | The chosen OAuth2 method is ignored | **Found** | Minor |
| [Hoppscotch #5800](https://github.com/hoppscotch/hoppscotch/pull/5800) | A script's error comes back after it is fixed | Close: the right code, but it feared scripts running at once | Minor |
| [Strapi #22139](https://github.com/strapi/strapi/pull/22139) | Two placeholders shown at once | Close: the right code, but another fault with it | Minor |
| [Karakeep #2442](https://github.com/karakeep-app/karakeep/pull/2442) | An image without text is reported as a failure | Missed | |
| [Outline #1954](https://github.com/outline/outline/pull/1954) | With no allowed domains set, everyone new is refused | Missed | |
| [Payload #16819](https://github.com/payloadcms/payload/pull/16819) | Fields inside a hidden group vanish | Missed: it found nothing | |

A serious finding stops a release until a person decides, so three of the nine would have been stopped by the reading alone. The other finds are shown without stopping anything.

**On the ordinary changes** there were 6 minor findings in 3 of the 9: three on Hoppscotch #5782, two on Uptime Kuma #3451 and one on Directus #25241. They haven't been checked against the running apps, so they are neither confirmed nor counted as false alarms. The other 6 changes got none.

Reviews took between 9 and 69 seconds. Each full answer is in `results/first-run/`.

## Rules

**Choosing the bugs**

1. Go down this list of open-source web apps in order, taking at most one bug from each, until there are ten: `TryGhost/Ghost`, `outline/outline`, `louislam/uptime-kuma`, `umami-software/umami`, `directus/directus`, `strapi/strapi`, `payloadcms/payload`, `medusajs/medusa`, `n8n-io/n8n`, `nocodb/nocodb`, `actualbudget/actual`, `immich-app/immich`, `calcom/cal.com`, `twentyhq/twenty`, `documenso/documenso`, `formbricks/formbricks`, `Budibase/budibase`, `hoppscotch/hoppscotch`, `requarks/wiki`, `karakeep-app/karakeep`.
2. In each, search its merged pull requests for the words "introduced in" and then "regression", newest first, up to 30 each. Take the first one that fits all of these:
   - It fixes a bug, and its text names the earlier pull request that caused it.
   - That earlier pull request is merged into the same repository, and changes at most 600 lines in at most 25 files, not counting lockfiles, snapshots and translations.
   - Someone using the app or its API would notice the bug. Styling, types, builds, tests and documentation don't count.
   - The cause can be seen in the earlier change together with the code around it. It doesn't depend on another change made later.
3. For each bug there is one **ordinary change**: the next pull request merged into that repository after the one that caused the bug, of the same kind and size limits, that hasn't been reverted and that no later merged pull request names as the cause of a bug.
4. An app with no such bug is skipped, and the reason is listed. Nothing is dropped after its review has run.

**Running it**

5. The review gets what it gets in Verbier: the code with the change applied, the change itself, and its title and description. Links and numbers of issues are removed, and so is anything written after it was merged. It isn't told that there may be a bug. It can read files and nothing else.
6. The instructions are the ones in [Verbier at commit `9e0d3d0`](https://github.com/pantalldev/verbier/blob/9e0d3d0/server/review.ts), unchanged. Each change is reviewed once.
7. Nothing from these apps is run, so this measures the reading alone. In Verbier, the running app then confirms what it can.

**Judging**

8. *Found* means a finding names the code that caused the bug and describes the failure that was later reported. Naming the right code with another failure, or the right failure with another cause, is *close* and counts as a miss.
9. For ordinary changes, a serious finding is a *false alarm* unless the problem can be confirmed in the code. Each one is listed with the reason.
10. The first run counts. Every answer is saved unedited.

## The second set

After the first run, the review was changed to read each change twice, looking for different things, and then to doubt its own findings ([commit `6b17eb5`](https://github.com/pantalldev/verbier/blob/6b17eb5/server/review.ts)). Running it again on the same bugs would prove little, because their misses are what it was changed for. So it gets new ones.

These rules were published after the new instructions were fixed, and before any of the new bugs were looked for. They are the ones above, except:

- The apps, in order: `RocketChat/Rocket.Chat`, `FlowiseAI/Flowise`, `langfuse/langfuse`, `ToolJet/ToolJet`, `triggerdotdev/trigger.dev`, `lobehub/lobe-chat`, `excalidraw/excalidraw`, `jellyfin/jellyfin-web`, `Kong/insomnia`, `usebruno/bruno`, `laurent22/joplin`, `TriliumNext/Trilium`, `PostHog/posthog`, `grafana/grafana`, `novuhq/novu`, `logto-io/logto`, `misskey-dev/misskey`, `danny-avila/LibreChat`, `homarr-labs/homarr`, `gristlabs/grist-core`.
- Both versions of the review read every change once: the first version (`9e0d3d0`) and the new one.
- The first run of each counts.

### Result: stopped early

The second set was stopped to save Claude usage. The new version reviewed only 2 of the 20 changes, so **it has no score**. Those two answers are saved in `results/second-set/new-version/`.

The first version reviewed all 20, and **found 2 of 10 bugs** (Joplin, rated serious, and Novu, rated minor). It came close on 3 (Excalidraw, Jellyfin and Misskey) and missed 4 (Trigger.dev, Insomnia, PostHog and Logto). Its answer on Rocket.Chat couldn't be read, which counts as a miss. It raised no serious finding on the 10 ordinary changes. Its answers are in `results/second-set/first-version/`.

## What this can't show

Claude may have seen some of these projects, and even the fixes, while it was trained. Newest first makes that less likely, and doesn't rule it out. Ten bugs are also few: the true rate could be quite different from the one measured.
