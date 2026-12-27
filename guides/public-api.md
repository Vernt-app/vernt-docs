# Public API reference

[All guides](../README.md#start-here) · [Access](#access) · [Supported reads](#supported-reads) · [Pagination](#pagination) · [Errors and retries](#errors-and-retries) · [Boundaries](#boundaries)

## Access

This guide covers the [JavaScript and TypeScript SDK](https://github.com/Vernt-app/vernt-sdk) [0.2.0](https://github.com/Vernt-app/vernt-sdk/releases/tag/v0.2.0) and the public [OpenAPI document](https://vernt.app/api/v1/openapi.json) for API version 0.3.2. Check the [developer interface](https://vernt.app/developers) and current schema before integrating. The table lists selected response fields for the supported SDK methods.

These **anonymous GET requests** require no API key or login. Use the default `baseUrl` of `https://vernt.app`. Store credentials for other APIs in server-side environment variables and exclude them from browser and Mini App bundles. Do not send bot tokens, Telegram launch data, wallet secrets or authorization headers. For a first run with no network access, follow the [offline quick start](developer-quickstart.md#offline-example).

## Supported reads

Each path below includes the API version. Use the SDK methods with plain arguments. Select a collection slug from the relevant response. A collection present in the gift catalog can be missing from the market feed and vice versa.

| SDK method | GET path | How to read the response |
| --- | --- | --- |
| `listGifts()` | `/api/v1/developer/gifts` | Array of catalog items with `id`, `kind`, `slug`, `name`, `aliases`, `firstSeen` and `observedAt`. The optional `upgradedAt` timestamp may be null. An `upgradeEvent` may also be present. |
| `getGift(slug)` | `/api/v1/developer/gifts/{slug}` | `discovery` and, when available, `models`, `symbols`, `backdrops` and launch pricing. Models have an ID and name. Symbols and backdrops have names. |
| `getGiftAsset(slug, asset)` | `/api/v1/developer/gifts/{slug}/{asset}` | `asset` is `image` or `animation`. A binary `Blob` can contain `image/webp`, `image/jpeg` or `application/x-tgsticker`. Check its type before rendering. |
| `getPriceHistory(slug)` | `/api/v1/market/gifts/{slug}` | `collection`, `unit`, `points` with `date` and nullable `floor`, `fetchedAt` and `sourceUrl`. |
| `getCollection(slug)` | `/api/v1/market/gift-intelligence/{slug}` | Market collection, optional metadata, attributed asking-price history and observed sales. Check `stale` and nullable `observedAt` before using its floor. |
| `getModel(slug, modelId)` | `/api/v1/market/gift-intelligence/{slug}/models/{id}` | Use a model ID from that collection. Read `floor`, `listings`, daily `days` and observed `sales`. Preserve the `partial` and `thin` flags. A model's series can be empty even when collection prices exist. |
| `getMarketSnapshot()` | `/api/v1/market/gift-intelligence/snapshot` | `source`, `observedAt`, `stale` and `collections`. The optional `floor` can be null. Preserve its amount string, currency, marketplace, basis and observation time when present. |
| `getMarketActivity(range)` | `/api/v1/market/gift-intelligence/activity?range=24h` | `sales` and `volume` may be null. Keep `asOf` and the selected range alongside `recent`. Volume is a string when available. |
| `getWalletActivity(address, { network: 'mainnet' })` | `/api/v1/chain-risk/{address}?kind=wallet&network=mainnet` | `status`, `address`, `network`, `observedAt` and `coverage.operationsChecked` describe the scope of the observation. |
| `getTransactions(address, { network: 'mainnet' })` | `/api/v1/assets/{address}/history?view=transactions&network=mainnet` | `subject`, `observedAt` and up to 20 `entries` with `hash`, `at`, `feeNano` and `operation`. This is a limited window. |

- Activity ranges are `24h` (default), `7d`, `30d`, `90d`, `1y` and `all`. Coverage still depends on the source.
- Both address methods accept `mainnet` or `testnet`. Select the intended network explicitly. The service receives the queried address.
- Observed gift kinds include `regular` and `collectible`. Handle new string values gracefully. Treat optional `launch.stars` and `discovery.upgradeStars` as separate amounts.
- Only display `NEW_GIFT_DISCOVERED` or `GIFT_UPGRADE_AVAILABLE` when confirmed by the corresponding event. Preserve its `id`, `type` and `occurredAt`. See [events and coverage](data-and-integrations.md#events-and-coverage).

## Pagination

`paginate(items, { page: 1, pageSize: 20 })` returns `{ items, total, page, pageSize, hasNext }` for an array you already have. Page numbers start at 1. This helper makes no HTTP requests. It cannot retrieve more transactions or show the size of the full market. A response may include `page.nextCursor`, but no cursor request parameter is documented for these reads.

## Errors and retries

The client defaults to `timeoutMs: 10000` per attempt (1–30,000 ms) and `maxRetries: 0` (0–2). The optional positive integer `maxRequests` caps attempts across one client instance, including retries. It defaults to unlimited. A local budget does not specify the service quota.

Only HTTP 429, 502, 503 and 504 are eligible for automatic retries when enabled. The SDK stops on 429 without a usable `Retry-After` and on server delays over five seconds. A 429 pauses new attempts on the same client for the indicated interval, or one second without a hint. Honor `Retry-After` or stop. Avoid layering another retry loop on top. Timeouts do not trigger automatic retries. Reuse permitted cached observations with a visible timestamp and stale label. Combine duplicate requests. Check current usage terms before polling.

This JavaScript function makes a live read only when called. It reports an unavailable result separately from an empty catalog. The caller can decide whether to schedule another attempt.

```js
import {
  createClient, HttpError, NetworkError, QuotaError, ResponseError, TimeoutError,
} from '@vernt-app/sdk';

const client = createClient({ timeoutMs: 5000, maxRequests: 10, maxRetries: 0 });

export async function readCatalog() {
  try {
    return { ok: true, gifts: await client.listGifts() };
  } catch (error) {
    if (error instanceof HttpError) {
      return { ok: false, status: error.status, retryAfterMs: error.retryAfterMs };
    }
    if (error instanceof QuotaError) return { ok: false, reason: 'local budget exhausted' };
    if (error instanceof TimeoutError) return { ok: false, reason: 'timeout' };
    if (error instanceof NetworkError) return { ok: false, reason: 'network unavailable' };
    if (error instanceof ResponseError) return { ok: false, reason: 'invalid response' };
    throw error;
  }
}
```

| Signal | Recommended handling |
| --- | --- |
| `HttpError` with status 429 | Stop polling. If `retryAfterMs` is present, wait at least that many milliseconds. If absent, defer until access guidance is clear. |
| HTTP 502, 503 or 504 | Show unavailable or clearly labeled cached data. Use bounded retries only when appropriate. |
| HTTP 400, 401, 403 or 404 | Review inputs, access rules and source coverage before making another request. Never try unrelated credentials. |
| `QuotaError` | Pause work and review the local budget. Keep the same client across related reads. |
| `TimeoutError` or `NetworkError` | Stop the attempt and show a recoverable failure. Check connectivity or the timeout. |
| `ResponseError` | Reject the unusable response. Compare the SDK version with the current public schema. |

## Boundaries

The SDK supports read-only requests. Account management, API key issuance, billing, transfers, signing, automatic event delivery and complete transaction history are outside this guide. The SDK sends no telemetry. Keep identifiers and response bodies out of diagnostics. See [proposals and version changes](proposals.md) for missing capabilities.

[Back to all guides](../README.md#start-here)
