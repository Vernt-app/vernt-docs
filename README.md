<p align="center"><a href="https://vernt.app/"><img src="https://github.com/user-attachments/assets/c7a5f28f-8450-4229-99a0-88124ebddf4e" alt="VERNT — Trust Through Proof" width="100%"></a></p>

# VERNT Documentation

**Trust through proof.** Public documentation for Telegram Gifts, digital collectibles, TON and open developer integrations.

[Website](https://vernt.app/) · [Telegram Mini App](https://t.me/verntbot) · [News](https://t.me/verntapp) · [SDK](https://github.com/Vernt-app/vernt-sdk) · [Examples](https://github.com/Vernt-app/vernt-examples)

## Start here

- [Public product guide](guides/public-product.md) — available public surfaces and how to interpret information.
- [Developer quick start](guides/developer-quickstart.md) — run a fictional price history offline, then try the [JavaScript](guides/developer-quickstart.md#javascript) or [TypeScript](guides/developer-quickstart.md#typescript) example.
- [Public API reference](guides/public-api.md) — anonymous GET requests, [supported methods](guides/public-api.md#supported-reads), [limits and errors](guides/public-api.md#errors-and-retries).
- [Data and integration policy](guides/data-and-integrations.md) — coverage, attribution, privacy and responsible requests.
- [Proposals and compatibility](guides/proposals.md) — open questions, version checks and rollback.
- [Public roadmap](ROADMAP.md) — planned improvements and ways to contribute.

## Quick start in four languages

- **English (EN)** — Run the [offline example](guides/developer-quickstart.md#offline-example) with Node.js 20+. No account or API key is required. Mark missing prices as unknown.
- **Deutsch (DE)** — Starte das [Offline-Beispiel](guides/developer-quickstart.md#offline-example) mit Node.js ab Version 20. Du brauchst weder ein Konto noch einen API-Schlüssel. Ein fehlender Preis bleibt unbekannt.
- **Українська (UK)** — Запустіть [приклад без підключення до мережі](guides/developer-quickstart.md#offline-example) за допомогою Node.js версії 20 або новішої. Обліковий запис і ключ API не потрібні. Якщо ціни немає, позначте її як невідому.
- **Русский (RU)** — Запустите [офлайн-пример](guides/developer-quickstart.md#offline-example) в Node.js 20 или новее. Аккаунт и ключ API не нужны. Если цена отсутствует, укажите, что она неизвестна.

## Scope

This is independently authored public documentation. It does not expose private architecture, database tables, infrastructure, deployment procedures, credentials or production source code. [Install the SDK](guides/developer-quickstart.md#install-the-sdk) on Node.js 20 or newer. The website's developer interface is authoritative for currently supported API contracts.

## Contribute

Run `node --test` with Node.js 20+ from this repository root. No package install is required. The offline checks follow local Markdown links and headings, validate URL syntax, parse JavaScript and JSON snippets and compare the standalone example with its expected output. External availability, SDK imports and TypeScript compilation require separate checks.

Report inaccuracies in Issues and propose improvements via pull requests. Use fictional examples and public links. For sensitive issues, use the [VERNT website](https://vernt.app/) and keep details out of public discussions.

## Developer resources

| Resource | Purpose |
| --- | --- |
| [Developer interface](https://vernt.app/developers) | Current public API contracts and access requirements |
| [SDK](https://github.com/Vernt-app/vernt-sdk) | JavaScript and TypeScript SDK 0.2.0 |
| [Examples](https://github.com/Vernt-app/vernt-examples) | Runnable offline demonstrations |
| [OpenAPI document](https://vernt.app/api/v1/openapi.json) | Machine-readable public schema |

Questions and suggestions are welcome in [Discussions](https://github.com/Vernt-app/vernt-docs/discussions). Browse [good first issues](https://github.com/Vernt-app/vernt-docs/labels/good%20first%20issue) for ways to help. Star the repository if you find it useful.


MIT — public documentation only.
