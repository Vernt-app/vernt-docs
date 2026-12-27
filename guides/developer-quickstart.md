# Developer quick start

The public [VERNT SDK](https://github.com/Vernt-app/vernt-sdk) preview includes URL helpers and an injectable, read-only JSON transport. It is not published to a package registry yet.

## Offline setup

Requires Node.js 20 or newer. Clone the SDK and examples alongside each other:

```bash
git clone https://github.com/Vernt-app/vernt-sdk.git
git clone https://github.com/Vernt-app/vernt-examples.git
cd vernt-sdk
npm test
cd ../vernt-examples
npm test
npm run demo
```

No API key, account or live network request is needed to run tests or the demo. Clone operations themselves require network access.

## Live integrations

Consult the [official VERNT developer interface](https://vernt.app/developers) for current endpoints, authentication, terms and quotas. Do not rely on illustrative `/demo/*` paths as production API contracts.

Keep credentials server-side and outside source control. Avoid submitting confidential, personal or financial data in bug reports. Test with synthetic data before integrating an actual service.
