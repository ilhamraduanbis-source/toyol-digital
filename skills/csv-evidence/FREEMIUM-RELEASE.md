# Toyol CSV Freemium release gate

Candidate: `worker-freemium.mjs`. Production remains `worker.mjs`; the previously verified PayAPI route must stay at 0.01 USDC.

## Owner-only prerequisite (no paid upgrades)
- Confirm Workers Free plan and remaining shared request quota in the authenticated Cloudflare account. Do not change account-wide billing, spending settings, or other Workers, including MYReady.
- Confirm the existing toyol-csv-evidence Worker and its active deployment/version; save that version ID for rollback. Confirm proposed rate-limiter namespace is unused across the account, or select another unique positive integer.
- Use existing authorized Cloudflare login locally. Do not paste credentials into chat or GitHub. No owner-funded payment test.
- Rate limiter 10/min per Cloudflare location, shared constant key. Approximate, not global; rejected requests still invoke the Worker. Start small. Free plan request quota is shared across the account. If quota or CPU limits endanger unrelated workloads, do not enable Basic. See https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ and https://developers.cloudflare.com/workers/platform/limits/.

## Prepare config, no deployment
From a clean checkout of the public Toyol repository:
```sh
cd skills/csv-evidence
npm install --ignore-scripts --no-audit --no-fund --package-lock=false
node --test audit.test.mjs freemium.test.mjs freemium-http.test.mjs
```
The local configuration is `wrangler.freemium-local.jsonc`; do not deploy it. Only after the prerequisites are verified, use a temporary production config copied from the tested local config, set name to the existing `toyol-csv-evidence`, workers_dev to true, and verified unused namespace_id. Preserve existing compatibility date, observability off and preview URLs disabled. Use `npx --no-install wrangler deploy --dry-run --config <temporary-config>` to verify bundling first. Only the owner-authorized deployment step may then target that exact Worker. Do not use any Cloudflare account-wide or MYReady change.

## Acceptance after deployment
- GET /health and original /openapi.json, /sample, /.well-known/x402 unchanged.
- POST /v1/csv/basic (synthetic CSV only) returns summary HTTP 200 without payment and rejects excessive use.
- POST /v1/csv/audit returns x402 v2 HTTP 402, amount 10000 atomic USDC, Base, existing recipient.
- POST /v2/csv/repair returns HTTP 402, amount 50000 atomic USDC, Base, same recipient.
- Invalid repair requests return HTTP 400 without payment. Do not pay for a self-test.
- On any regression, rollback to the recorded previous production version. Do not advertise or register new routes until public acceptance checks pass.
- Request/response body logging remains disabled. The free and pro endpoints are not currently public; no claim of customer revenue.
- Independent paid settlement test for v2 remains outstanding.
