# Integration proposals and compatibility

[All guides](../README.md#start-here) · [Supported reads](public-api.md) · [Roadmap](../ROADMAP.md)

## Proposed capabilities

These proposals need review and public documentation before implementation. They have no promised delivery date. Do not construct speculative URLs, query parameters or credentials.

| Gap today | Minimum proposal for review | Safe behavior today |
| --- | --- | --- |
| No documented cursor input for market activity or extended transaction history | Specify an opaque cursor, scope, stable ordering, expiry, item limits and end-of-list behavior. Test repeated pages and expired cursors with fixtures. | Page the received array locally. Label limited results and stop at the available window. |
| Discovery and upgrade events appear only when observed | Define event identifiers, timestamp semantics, source coverage, deduplication and recovery after missed observations before adding a subscription. | Display confirmed records only. Refresh on demand within published limits. |
| No SDK key issuance, usage dashboard or billing interface | Publish a separate access contract covering scope, expiry, revocation, redaction and quota signals before considering an opt-in client. Review privacy and abuse risks first. | Use only the documented anonymous reads and set a local request budget. Stop on denied access. |

Discuss changes in [public discussions](https://github.com/Vernt-app/.github/discussions). Include a use case, synthetic request and response examples, failure cases and a migration plan. Keep sensitive security reports private.

## Compatibility and rollback

1. Record the SDK version, archive or source revision, reviewed OpenAPI version and matching examples. Keep a previously tested archive and dependency lockfile available.
2. Before upgrading, compare the [current schema](https://vernt.app/api/v1/openapi.json) with the fields your application consumes. Accept extra fields, preserve unknowns and reject invalid required data. Test missing values, stale snapshots, rate limits and failures offline.
3. Enable changed behavior separately from existing reads. Verify a small number of permitted requests with a bounded client before wider rollout. Keep new capabilities disabled until their contract is public.
4. If compatibility breaks, stop affected reads, disable the change and restore the previous SDK and lockfile. Rerun the same checks. If the service contract has also changed, keep the affected feature unavailable until a compatible client is verified. Rolling back a client cannot restore a retired API.

[Back to all guides](../README.md#start-here)
