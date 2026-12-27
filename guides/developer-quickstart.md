# Developer quick start

[All guides](../README.md#start-here) · [Offline example](#offline-example) · [Install the SDK](#install-the-sdk) · [JavaScript](#javascript) · [TypeScript](#typescript) · [Troubleshooting](#troubleshooting)

Start with Node.js 20 or newer. The first example works without an account, API key, package install or internet connection. Only the TypeScript example below calls the public API.

## Offline example

Save this JavaScript as `prices.mjs` and run `node prices.mjs`. The fictional series represents a price history with one missing observation.

```js
const history = {
  collection: 'Sample Gift',
  unit: 'TON',
  points: [
    { date: '2026-01-01', floor: 2.5 },
    { date: '2026-01-02', floor: null },
  ],
};

for (const { date, floor } of history.points) {
  const price = floor == null ? 'unknown' : `${floor} ${history.unit}`;
  console.log(`${date} | ${history.collection} | ${price}`);
}
```

Expected output

```text
2026-01-01 | Sample Gift | 2.5 TON
2026-01-02 | Sample Gift | unknown
```

The second row has no observed floor. Keep the gap on a chart. A drop to zero would tell a different story. See [market data and provenance](data-and-integrations.md#reading-a-price).

## Install the SDK

Use Node.js 20+ with ESM. Check the [v0.2.0 release notes](https://github.com/Vernt-app/vernt-sdk/releases/tag/v0.2.0) for the archive checksum and verified distribution channels. In your project, install the GitHub archive directly.

```bash
npm install --ignore-scripts https://github.com/Vernt-app/vernt-sdk/releases/download/v0.2.0/vernt-app-sdk-0.2.0.tgz
```

Once npm is listed in the release notes, you can instead run `npm install --save-exact @vernt-app/sdk@0.2.0`. Verify the SHA-512 value from `npm view @vernt-app/sdk@0.2.0 dist.integrity` against the release notes.

### Check the examples

Download the public [examples](https://github.com/Vernt-app/vernt-examples) and install the same archive there. The download needs internet access. The tests use synthetic responses and run offline.

```bash
git clone https://github.com/Vernt-app/vernt-examples.git
cd vernt-examples
npm install --ignore-scripts --no-save --package-lock=false https://github.com/Vernt-app/vernt-sdk/releases/download/v0.2.0/vernt-app-sdk-0.2.0.tgz
npm run sdk:test
```

Run `npm test` and `npm run demo` to try the standalone examples. Explore `npm run bot`, `npm run mini-app`, `npm run watchlist` and `npm run rate-limit` there too.

## JavaScript

Save this as `catalog.mjs` in the directory where you installed the SDK. Run `node catalog.mjs`. The injected `fetchImpl` returns a fictional catalog in memory. `paginate` slices that array locally.

```js
import { createClient, paginate } from '@vernt-app/sdk';

const client = createClient({
  fetchImpl: async () => Response.json([{
    id: '100',
    kind: 'regular',
    slug: 'samplegift',
    name: 'Sample Gift',
    aliases: [],
    firstSeen: '2026-01-01T00:00:00Z',
    observedAt: '2026-01-01T00:00:00Z',
  }]),
});
const page = paginate(await client.listGifts(), { page: 1, pageSize: 20 });
console.log(page.total, page.items[0]?.name);
```

Expected output

```text
1 Sample Gift
```

## TypeScript

**Optional live read.** Use this in a TypeScript ESM project with NodeNext module resolution, for example in a `.mts` file compiled by your project. This sends one anonymous request for a public market snapshot to `https://vernt.app`. Contents change over time.

```ts
import { createClient } from '@vernt-app/sdk';

const client = createClient({ maxRequests: 1, maxRetries: 0 });
type Snapshot = Awaited<ReturnType<typeof client.getMarketSnapshot>>;

function describe(snapshot: Snapshot): string {
  const freshness = snapshot.stale ? 'stale' : 'no stale flag';
  return `${snapshot.source} | ${snapshot.observedAt} | ${freshness} | ${snapshot.collections.length} collections`;
}

console.log(describe(await client.getMarketSnapshot()));
```

Before using a live read in an application, add [error handling and request limits](public-api.md#errors-and-retries). The [public API reference](public-api.md) lists supported reads. Paths such as `/demo/*` in test fixtures are illustrative only.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `ERR_MODULE_NOT_FOUND` or an import syntax error | Use Node.js 20+, save JavaScript as `.mjs` and install the archive in the project containing the file. |
| npm returns 404 | Check the distribution channels listed for that version. Use the exact GitHub archive URL above if the registry package is unavailable. |
| Empty page or unknown price | Start at page 1. Check the observation time, collection and source before interpreting missing values. |
| HTTP 404 for a slug | Use a slug returned by the relevant catalog or market source. Their coverage differs. |
| HTTP 429 or a timeout | Stop the current request loop. Follow [retry guidance](public-api.md#errors-and-retries) before scheduling another read. |

[Back to all guides](../README.md#start-here)
