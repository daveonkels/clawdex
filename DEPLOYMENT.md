# Cloudflare deployment

## December 12, 2026 — discovery and comparison refresh

Published `c1fa77ef-ba00-48e2-9290-eeb8e4d27661` to shelldex.com.
The previous production version was `131de192-7db9-4fd5-bc07-8cc3a3211ceb`.
The collection at 2026-12-13 02:58 UTC was December 12 in Chicago.
Agent Vault refreshed 50 available repositories. ApexClaw remains historical.

### Growth baseline

Search Console Web search for the domain, read December 12. The 28-day
report spans the November deployment. Use the shorter comparison to isolate
the dates after that release. Neither comparison establishes causality.

| Metric | Nov 14–Dec 11 | Oct 17–Nov 13 | Nov 28–Dec 11 | Nov 14–27 |
| --- | ---: | ---: | ---: | ---: |
| Clicks | 90 | 110 | 40 | 50 |
| Impressions | 8,226 | 11,991 | 4,385 | 3,841 |
| CTR as displayed | 1.1% | 0.9% | 0.9% | 1.3% |
| Average position | 9.8 | 8.9 | 10.4 | 9.0 |

Hermes vs Nanobot fell from 28 clicks to 7 over the 28-day windows.
Hermes vs NanoClaw rose from 15 to 18. AstrBot recorded 2,459 impressions
with zero clicks. Across the domain, “astrbot keepalive” recorded 1,256
impressions and zero clicks. MimiClaw gained six clicks from a base of zero.
Keep page and query counts separate. The December 6 coverage report showed
128 indexed URLs across the property. Exclusions include redirects, alternate
URLs and intentional noindex responses. The previous 143-URL sitemap was
read successfully December 7. Check recrawl of the new sitemap separately.

Use December 13–26 versus November 28–December 11 once the full data
is available. A useful initial target is at least 50 Google clicks, the first
organic click for the refreshed AstrBot profile and more than three clicks for
Hermes vs Nanobot. Check impressions and CTR per page and query. Recheck
the full 28 days through January 9. Cloudflare Analytics was signed out,
so there is no verified visitor-to-setup conversion baseline. A setup link
click measures intent only. No new third-party tracker was added.

### Release and verification

- Added task-based guides for AstrBot vs LangBot and MimiClaw vs ZClaw,
  expanded Hermes vs Nanobot and added a sourced AstrBot keepalive answer.
  Updated mobile and desktop routes from search to comparison and setup.
- Weekly analysis uses 14 complete UTC days for both columns. LangBot had
  4,620 additions December 6–12 versus 133 the prior week. GitHub counts
  stars still present at collection. Net growth still requires real snapshots.
  The original November study retains its frozen observation window.
- Preserved all 80 existing comparison pages. The new canonical URLs are
  `/compare/mimiclaw-vs-zclaw/` and `/compare/hermes-vs-openhuman/`.
  The sitemap check protects the 82 published URLs in
  `scripts/published-comparisons.txt`. Review URL changes during curation.
- The comparison hub HTML fell from 134,408 to 86,305 bytes before
  compression and from 15,994 to 13,621 bytes with local gzip. These
  are build sizes. Field Core Web Vitals were unavailable.
- Passed 15 regression tests, 51 catalog checks, editorial checks and
  819 internal link, asset and fragment checks across 148 HTML pages.
  Desktop and 375px preview covered multi-term search, selecting agents,
  shared comparisons, the setup jump and weekly analysis.
- All 145 live sitemap URLs returned matching titles, descriptions, H1s
  and canonical tags. Both JSON indexes, WebMCP script, AstrBot Markdown
  and all five guide mirrors matched the build byte for byte. Production
  smoke checks passed 74 of 74.

## November 27, 2026 — performance check-in and content refresh

- Production version: `131de192-7db9-4fd5-bc07-8cc3a3211ceb`.
- Prior version for rollback: `9071b10b-a843-43c0-b5dd-68119a687814`.
- Refreshed all 51 catalog records through Agent Vault: 50 available repositories;
  ApexClaw retains explicitly historical metrics. Collection timestamp is
  November 28 UTC (November 27 in America/Chicago). No dependency changes.
- Added sourced, dated practical guides for Hermes–NanoClaw, Hermes–Nanobot,
  and Nanobot–ZeroClaw, unique search descriptions, and prominent comparison-hub links.
- Removed build-time sitemap lastmod values: rebuilding alone does not establish
  a significant page update. Guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Validation: 14 regression tests, 51 project validations, 143 sitemap URLs,
  80 self-canonical comparison pages, editorial consistency, and zero unresolved
  internal links across 146 HTML pages. Production: 73 smoke checks passed;
  live project and leaderboard JSON exactly matched the build; all three new
  guides and the sitemap change verified. Comparison layout checked in browser.

Search Console baseline, read from the connected browser November 27:

| Metric | Oct 29–Nov 25 | Oct 1–28 |
| --- | ---: | ---: |
| Clicks | 98 | 132 |
| Impressions | 9,193 | 11,177 |
| CTR (displayed) | 1.1% | 1.2% |
| Average position | 9.0 | 8.7 |

Clicks declined 25.8%, impressions 17.8%. Hermes–NanoClaw went from 32 to 14
clicks (480 to 294 impressions); Hermes–Nanobot from 38 to 8 (493 to 215).
Those losses exceed the net site decline; other pages partly offset them.
Nanobot–ZeroClaw rose from 7 to 8 clicks. These observations establish priorities,
not a causal diagnosis or a prediction of ranking gains.

Cloudflare's last-30-day view showed 162.99K requests, 30.24K reported visits,
59.20% cache hit rate, and 0.04% 5xx responses. These are not human-only audience
counts. Filtering to 404 showed 56.2K requests; the sampled top paths were
scanner probes such as `/xmlrpc.php`, `/.env`, and `/.git/HEAD`. That sample does
not establish that every 404 is a scanner. Last 24 hours showed zero 5xx responses.
Recheck these three comparison pages and sitewide clicks after a full 28-day window.

ShellDex is built by Astro and deployed as static assets on Cloudflare Workers.

- Production URL: `https://shelldex.com`
- Worker: `shelldex-com`
- Build output: `dist/`
- Routing: the production custom domain is declared in `wrangler.jsonc`
- Package manager: the exact pnpm version in `package.json` (11.19.0)

## Refresh metrics through Agent Vault

On Dave's workstation, with the approved `shelldex-github-metrics` service:

```sh
pnpm run enrich:vault
pnpm run deploy:dry-run
pnpm run check:sitemap
pnpm run deploy
```

The vault refresh runs on this Mac. It collects public repository metadata and
latest releases through the VM 108 broker using the existing private route through
Neptune. Credentials never enter the repository. Use the installed wrapper at
`~/.agents/skills/agent-vault-cli/scripts/vault_run.py`.
The service uses `GITHUB_PUBLIC_READ_TOKEN` with bearer authentication for
`api.github.com/repos/*`. No GitHub write permissions are needed.

All repository responses must succeed and validate before project data is
changed. A 404 for a latest release means no published release. A 404 for a repository
retains its last known metrics with an explicit unavailable flag and the original
metric timestamp. Rate limits, authorization failures, missing responses, and
other API errors stop the update. Incomplete batches
must not be published. Repository IDs are retained so a reused URL cannot silently
replace a tracked project. For redirects, verify and update the YAML repository
URL; do not broaden Vault rules to follow unrelated paths.

For an environment with an approved `GITHUB_TOKEN` already supplied:

```sh
pnpm run build:refresh  # refresh, then build for review
pnpm run deploy        # validate, test, build, check sitemap, publish
# Or, to refresh and publish in one step:
pnpm run deploy:refresh
```

Do not run a refresh without authenticated access: the full batch exceeds the
anonymous GitHub API hourly allowance. Agent access to credentials must use
Agent Vault rather than a local .env file or another credential store.

## Saved data and ordinary builds

```sh
pnpm run validate
pnpm run test
pnpm run build
pnpm run check:sitemap
pnpm run check:editorial
```

Ordinary builds make no GitHub requests. They use `github_data` in the tracked
`src/data/projects/*.yml` files for all star counts and rebuild
`src/data/generated/leaderboard.json` from those same snapshots. A clean checkout
does not need an ignored leaderboard or star cache to build.

`src/data/star-history.json` retains daily star snapshots for growth calculations.
The refresh also backfills daily star additions from GitHub's paginated
`stargazers/history` endpoint into `src/data/star-activity.json`, keyed by
repository ID. It omits the incomplete collection day. The directory charts
the last 30 completed days and each profile JSON includes the stored series
as `daily_star_additions`. GitHub counts creation dates for stars still present
at collection time. Keep both history files with the refreshed YAML files. Seven-day
growth is unavailable until a snapshot from the actual date seven days earlier
exists. A first refresh or repeated same-day refresh must not manufacture zero
growth. Old `.enrichment-history.json` and `.stars-cache.json` files are unused.

There is currently no scheduled refresh or automatic deployment on Git pushes.
New projects and editorial descriptions still require YAML edits. The displayed check date refers to the data collection, not the date the HTML
was rebuilt. Unavailable repositories show their older metric date separately.

Metric-based editorial copy is generated by `src/lib/editorial.ts` from the same
saved snapshots. The FAQ renders the same ranking, winner description, and
language answers in visible text and JSON-LD. Comparisons require two measured
growth values covering the same week; missing history is never treated as zero.
`pnpm run test` exercises changing winners, ties, unavailable repositories, and
missing growth. `pnpm run check:editorial` checks the built pages against the
saved data and verifies visible FAQ answers match their structured data. The
normal deploy command runs this check before publishing.

## Cloudflare authentication and verification

Wrangler uses its local OAuth login. If it has expired, the human runs:

```sh
pnpm exec wrangler login
```

A deploy updates `shelldex.com` and does not publish a `workers.dev` hostname.
`src/worker.js` negotiates Markdown mirrors for HTML routes when clients request
`Accept: text/markdown`; other assets are served directly. Cloudflare Web Analytics is managed in the dashboard. After publishing, check:

```sh
pnpm exec wrangler deployments list
bash scripts/test-agent-ready.sh
curl -fsS https://shelldex.com/api/projects.json
curl -fsS https://shelldex.com/api/leaderboard.json
```

Verify all 54 projects (or the current registry count) appear, enrichment dates
are current, and project/leaderboard counts agree. Record the prior version before
publishing. To roll back, run `pnpm exec wrangler rollback <version-id>`.

## Live redirect checks

After Wrangler publishes, both `pnpm run deploy` and `pnpm run deploy:redirect`
run `pnpm run check:redirects`. The refresh deployment inherits the same check.
Dry runs skip it. Run the check on its own to verify production without publishing.

- Twenty requests cover HTTP and HTTPS on both legacy domains. Each must
  return a 301 to the exact Shelldex path and encoded query, then a 200.
- GitHub checks cover the repository, issue list, issues 6 and 7, pull request 8,
  contributor guide and both submission templates. The login redirect must
  preserve the selected template. Use an HTML Accept header when reproducing
  issue requests. GitHub can return 404 for the default wildcard header.
- The GitHub API must retain repository ID 1166963227 and resolve issue 7
  to Shelldex. Both public Git URLs must advertise the same HEAD.

Each failed check retries once. A persistent failure exits nonzero and reports
the affected URL or Git check. The deployment is already live and there is no
automatic rollback. Check the reported destination and rerun the standalone
command before deciding whether a Worker rollback would help. Keep the old
GitHub name unused so GitHub continues to redirect it.

## Dependency setup

If dependencies are missing, use only `sfw pnpm install --frozen-lockfile` under
the workstation package policy. Stop on any Socket warning, unknown result, or
fetch failure. Dependency changes and package-manager upgrades require human
approval; routine refreshes and deploys do not require dependency updates.

## Metrics deployment — November 1, 2026

- Version: `132844f7-b633-4729-bc89-70d5cea96389`
- Previous version (rollback): `b2e92d42-7d13-45cc-ae91-846b864c9548`
- Registry: 54 projects; 53 current snapshots and ApexClaw's explicitly marked
  historical snapshot from July 18 (repository now returns 404).
- Combined stars: 1,034,507, including ApexClaw's last known 25.
- Corrected seven moved repository URLs, including OpenCrabs' former URL now
  pointing to a new fork. Stable repository IDs guard future refreshes.
- Verification: four regression tests, all 54 YAML records, 144 sitemap URLs,
  local browser search/sorting, and all 73 production smoke checks passed.
  Published project and leaderboard JSON exactly matched the tested build.
- Weekly growth is unavailable until a matching snapshot seven days earlier
  exists; today's collection establishes a new baseline.

## Legacy domain redirect — November 1, 2026

`theclawdex.com` and `www.theclawdex.com` now issue permanent 301 redirects to
`https://shelldex.com`, preserving the complete path and query string.

- Worker: `shelldex-legacy-redirect`
- Version: `75497e6d-a3ad-4595-9bc8-06b06df560b4`
- Configuration: `redirect/wrangler.jsonc`
- Handler: `redirect/worker.js`
- Publish: `pnpm run deploy:redirect` (runs regression tests first)
- Routes: `theclawdex.com/*` and `www.theclawdex.com/*` in the
  `theclawdex.com` zone. Both existing DNS records must remain Cloudflare-proxied.

The route Worker handles requests before the old origin is contacted. This
resolves the previous 522 responses without depending on that origin. A
custom-domain binding conflicted with existing records; the deployed setup uses
Worker routes. The main Shelldex Worker is a separate deployment.

Verified 20 exact first-hop 301 responses covering HTTP/HTTPS, apex/www,
homepage, project, comparison, API, and query-string URLs. Five additional
follow-through checks confirmed a single redirect to the expected destination:
four successful pages and one genuine 404 for a nonexistent page.

If this redirect must be disabled, remove these two Worker routes in the
Cloudflare zone. That restores the old DNS/origin handling, which previously
returned 522. Keep the old domain registered to preserve existing inbound links.

## Latest verified deployment — editorial consistency, November 1, 2026

- Version: `bd4983b1-0fd6-4a77-9b8a-fd94a73dc03a`
- Previous version (rollback): `132844f7-b633-4729-bc89-70d5cea96389`
- FAQ rankings, winner descriptions, and language counts now derive from saved
  metrics, with matching visible answers and structured data. Removed stale
  growth, adoption, and relative-date claims from analysis and recommendations.
- Uses the November 1 metrics refresh above; no new collection was needed.
- All 10 regression tests, 54 YAML validations, 144 sitemap URLs, and the new
  generated editorial checks passed before publishing.
- Live verification: all 73 production smoke checks passed. FAQ, analysis, best
  alternatives, About, and a representative comparison page matched their built
  editorial/structured data. Comparison Markdown and both public JSON APIs
  matched the tested build.
- The legacy redirect Worker remains a separate deployment.

## November 7, 2026 — agent-only directory and legacy traffic

Cloudflare Worker `shelldex-com` version `31ef4fff-d954-4741-85bd-628c9534e28b`
serves the verified 49-agent catalog. Previous version:
`bd4983b1-0fd6-4a77-9b8a-fd94a73dc03a`. In Cloudflare Workers & Pages →
shelldex-com → Deployments, that previous version is the rollback target.

- Run `pnpm run enrich:vault` to collect a new snapshot, then `pnpm run deploy`.
  The deployment validates the catalog, runs regression tests, builds, checks
  the sitemap, checks editorial claims, and follows local links and fragments
  in the built output. No external fetch is part of a normal build.
- The routing manifest is generated alongside the leaderboard. Known aliases,
  removed profiles and former comparison permutations are handled at the
  edge; current comparisons outside the curated set open the comparison page
  with both agents selected. Keep mappings in `src/lib/catalog-redirects.js`
  when retiring more entries. Unknown URLs still return HTTP 404.
- Production verification: all 144 previous sitemap URLs, all 139 new sitemap
  URLs, and 118 explicit redirects from the old server config reached HTTP
  200. All 49 JSON and Markdown profiles matched the expected paths and all
  73 agent-readiness checks passed. Both legacy domain variants preserved
  a sample retired-profile URL’s query through to the current agent profile.
