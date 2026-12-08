| Field | Value |
| --- | --- |
| when | 08-12-2026 10:51 AM UTC / 08-12-2026 04:21 PM IST |
| agent | opencode |
| ask | Add separate portless scripts for sharing the dev site over Tailscale, plus a Tailscale Service URL, and open a PR without merging |
| did | Added `web:dev:tailscale` and `web:dev:tailscale:service` at root and in `apps/web`, a `@repo/utils/portless` helper that reads `PORTLESS_TAILSCALE_URL`, and allowed the shared tailnet host in `apps/web/next.config.ts` and better-auth `baseURL.allowedHosts`; documented in README and dev-toolkit |
| outcome | Lint, typecheck and oxfmt pass; branch `feat/tailscale-portless` pushed with a PR open to `main`, not merged |
