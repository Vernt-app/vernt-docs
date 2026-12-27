# VERNT developer ecosystem roadmap

**Status: early public developer preview.** This roadmap describes intentions, not release dates or guarantees. The current public interface is the authority for supported endpoints.

| Area | Currently available | Next steps |
| --- | --- | --- |
| JavaScript / TypeScript SDK | [Preview guide](guides/developer-quickstart.md) for read-only access and local package installation | Verify packaged releases against the public schema and matching examples |
| Documentation | [Supported reads](guides/public-api.md), [provenance](guides/data-and-integrations.md) and [multilingual onboarding](README.md#quick-start-in-four-languages) | Review [proposals](guides/proposals.md) before documenting new capabilities |
| Examples | [Runnable recipes](https://github.com/Vernt-app/vernt-examples) for a watchlist, backoff, Telegram and a market table | Verify the examples against the first registry package |
| Release quality | Offline documentation checks and MIT-licensed public source | Publish a tested preview release, package documentation and reproducible checks |

## Follow or contribute

[Back to the guide index](README.md#start-here) · [Compatibility and rollback](guides/proposals.md#compatibility-and-rollback)

- [SDK: verify public API contracts](https://github.com/Vernt-app/vernt-sdk/issues/1)
- [SDK: improve error handling](https://github.com/Vernt-app/vernt-sdk/issues/2)
- [SDK: release preparation](https://github.com/Vernt-app/vernt-sdk/issues/3)
- [Docs: developer quickstart](https://github.com/Vernt-app/vernt-docs/issues/1)
- [Docs: data provenance](https://github.com/Vernt-app/vernt-docs/issues/2)
- [Docs: navigation and localization](https://github.com/Vernt-app/vernt-docs/issues/3)
- [Examples: watchlist](https://github.com/Vernt-app/vernt-examples/issues/1)
- [Examples: rate-limit handling](https://github.com/Vernt-app/vernt-examples/issues/2)
- [Examples: accessible market summary](https://github.com/Vernt-app/vernt-examples/issues/3)

Propose other ideas in [community discussions](https://github.com/Vernt-app/.github/discussions). Contributions must concern public tools only.

## Scope

Private product code, internal infrastructure, proprietary datasets, unpublished routes, credentials and payment systems are outside the public roadmap. No release will imply that an unverified endpoint or feature is available.
