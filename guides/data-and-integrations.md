# Data and integrations

[All guides](../README.md#start-here) · [Reading a price](#reading-a-price) · [Events and coverage](#events-and-coverage) · [Access](#access) · [Privacy and security](#privacy-and-security)

## Reading a price

A floor describes the lowest price observed under a source's rules. A listing is an asking price. A recorded sale provides evidence that a trade took place. An estimate is an inference. Give each a distinct label so readers can tell what happened.

For example, consider this fictional snapshot excerpt. The values illustrate presentation only.

```json
{
  "source": "Example market feed",
  "observedAt": "2026-01-03T10:15:00Z",
  "stale": true,
  "collections": [
    {
      "slug": "samplegift",
      "name": "Sample Gift",
      "floor": {
        "amount": "2.50",
        "currency": "TON",
        "marketplace": "Example Market",
        "basis": "listing",
        "observedAt": "2026-01-03T10:00:00Z"
      }
    },
    { "slug": "samplebadge", "name": "Sample Badge", "floor": null }
  ]
}
```

An interface could display the following text.

> **Stale snapshot** · Example market feed · 3 January 2026, 10:15 UTC<br>
> Sample Gift · Listing floor 2.50 TON · Example Market · observed at 10:00 UTC<br>
> Sample Badge · Floor unknown

The listing was observed 15 minutes before the snapshot. Its current availability and eventual sale price are unknown. The second collection has no usable floor. Leave that cell unknown and exclude it from numeric totals. If you aggregate prices, label the total as partial and show how many collections contributed.

| Evidence | Keep with the value |
| --- | --- |
| Snapshot | Source, snapshot time, stale flag and each floor's amount, currency, marketplace, basis and observation time. Preserve decimal strings. |
| Price history | `sourceUrl`, `fetchedAt`, unit and each point's date. The retrieval time applies to the series. A missing day or null floor is a gap. |
| Market activity | Selected range and `asOf`. Preserve a measured zero. Missing `sales` or `volume` means the metric is unknown. |
| Cached results | Original source and observation time, plus a separate cache or refresh timestamp. Mark stale values visibly, including in accessible text. |

## Events and coverage

- `firstSeen` records discovery by the source. It cannot establish a collection's launch date. `observedAt` identifies the observation.
- For gift details, read `discovery.event` and `discovery.upgradeEvent` when present. Deduplicate confirmed events by ID and use `occurredAt` for their time. A newly seen catalog row alone does not establish an upgrade. Missing upgrade data leaves its status unknown.
- A successful gift lookup does not guarantee price history or an available asset. Markets, collections and time windows may have different coverage. Never fill gaps by guessing a slug, price or currency.
- For wallet results, report the network, observation time and `coverage.operationsChecked`. A transaction window or an empty result cannot establish an address owner's identity, safety or complete history.

## Access

Use [documented public reads](public-api.md) and follow source terms, attribution rules and data use restrictions. Respect [request limits](public-api.md#errors-and-retries), cache only permitted results and avoid duplicate requests.

## Privacy and security

Do not publish real user profiles, credentials, private logs, production configurations, database exports or source-provider secrets here. Use fictional fixtures for examples. Request public contract changes through [Issues](https://github.com/Vernt-app/vernt-docs/issues). Report vulnerabilities privately.

The MIT license covers the public repository's authored material. Third-party data and artwork, private VERNT services, credentials and datasets fall outside that license.

[Back to all guides](../README.md#start-here)
