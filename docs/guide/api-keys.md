# API keys & CI

Trigger runs and access the API from your CI pipeline.

## Steps

1. **Create a key** — **Administration → API keys → Create**. Copy the key immediately — it is only shown once.
2. **Authenticate requests** — Send the key in the `X-Api-Key` header on API calls from your pipeline.
3. **Revoke when done** — Delete keys you no longer need. Revoked keys stop working immediately.

::: warning
Store API keys as CI **secrets** — never commit them to source control.
:::

## Example

```bash
curl -H "X-Api-Key: $ATIP_API_KEY" \
  https://your-atip-host/api/v1/projects
```
