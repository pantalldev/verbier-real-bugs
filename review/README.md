# Would the code review have found it?

Verbier has Claude read every change before it is released. This measures how often that reading finds a bug that really shipped, and how often it raises an alarm over a change that was fine.

**These rules were published before any of the bugs were looked for.** Results are added below once the first run is done.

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

## What this can't show

Claude may have seen some of these projects, and even the fixes, while it was trained. Newest first makes that less likely, and doesn't rule it out. Ten bugs are also few: the true rate could be quite different from the one measured.
