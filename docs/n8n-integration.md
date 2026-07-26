# RealTwin n8n integration

The Automation & AI Workflows page uses this trust boundary:

`React browser → RealTwin automation API → n8n API/protected webhook`

The browser never receives the n8n API key, webhook secret, internal URL, authorization headers, or raw execution data.

## Local setup

Copy `apps/automation-api/.env.example` into the environment used to launch the API. Copy `apps/retail-management/.env.example` if the API is not at `http://localhost:3333`.

Required server variables:

- `N8N_BASE_URL`: n8n origin. Use `http://localhost:5678` when the API runs on the host and `http://host.docker.internal:5678` when the API runs in Docker Desktop.
- `N8N_API_KEY`: create an API key in n8n under **Settings → n8n API**. Availability and labels depend on the installed n8n edition/version.
- `N8N_WEBHOOK_BASE_URL`: normally `<n8n-origin>/webhook`.
- `N8N_WEBHOOK_SECRET`: a long random value shared only by the API and the n8n process.
- `N8N_WORKFLOW_MAP`: server-side allowlist. A workflow is executable only when its alias has a fixed `webhookPath`.
- `N8N_EDITOR_PUBLIC_URL`: optional admin-facing editor URL. It contains no credentials.

`AUTOMATION_AUDIT_FILE` is an append-only JSON Lines audit repository with restrictive file permissions. This workspace has no PostgreSQL/database layer or migration tool; production deployment should replace `AuditRepository` with the platform database implementation. Payloads and secrets are not recorded.

Start n8n with Docker from Command Prompt:

```cmd
docker volume create n8n_data
docker run --name realtwin-n8n --rm -it -p 5678:5678 -e N8N_WEBHOOK_SECRET=replace-with-a-long-random-secret -e MANAGER_NOTIFICATION_URL=http://host.docker.internal:3333/your-notification-adapter -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

In another Command Prompt, set server variables and start both apps:

```cmd
set N8N_BASE_URL=http://localhost:5678
set N8N_WEBHOOK_BASE_URL=http://localhost:5678/webhook
set N8N_API_KEY=your-n8n-api-key
set N8N_WEBHOOK_SECRET=replace-with-the-same-long-random-secret
set N8N_WORKFLOW_MAP={"retail-occupancy-alert":{"n8nId":"REPLACE_AFTER_IMPORT","name":"Retail Occupancy Alert","category":"Operations","webhookPath":"retail-occupancy-alert","allowedRoles":["ADMIN"],"allowedPayloadFields":["eventType","storeId","cameraId","entered","exited","currentOccupancy","capacity","timestamp"]}}
npm run dev
```

## Import and activate the sample

1. Open `http://localhost:5678`.
2. Import `automation/n8n/workflows/retail-occupancy-alert.json` from file. Import is deliberately manual and never overwrites your instance.
3. Configure `MANAGER_NOTIFICATION_URL` for a trusted notification adapter. Do not point it at an untrusted destination. Add authentication in n8n credentials when the adapter requires it.
4. Save the workflow, copy its n8n workflow ID into `N8N_WORKFLOW_MAP`, and activate it.
5. Restart the RealTwin automation API after changing environment variables.

The workflow validates the shared secret and payload, calculates occupancy percentage and severity, invokes the configured notification channel, and returns a sanitized accepted result. RealTwin records the request outcome in its audit repository.

## Test end to end

1. Sign in to RealTwin with an account containing `automation:read`, `automation:execute`, and (for the editor link) `automation:manage`.
2. Open **Automation & AI**. Confirm the connection badge and live workflow list.
3. Execute **Retail Occupancy Alert**, accept the confirmation, and inspect recent executions in n8n/RealTwin.
4. Verify an audit line was added to `data/automation-audit.jsonl` and that it contains no payload, API key, or header.
5. Stop n8n and refresh to verify disconnected/error states; set a very low `N8N_REQUEST_TIMEOUT_MS` to verify timeout handling.

Direct webhook test from Command Prompt (replace the secret; this bypasses RealTwin and is for workflow diagnosis only):

```cmd
curl.exe -X POST http://localhost:5678/webhook/retail-occupancy-alert -H "content-type: application/json" -H "x-realtwin-webhook-secret: replace-with-secret" -H "x-correlation-id: manual-test-001" -d "{\"eventType\":\"OCCUPANCY_THRESHOLD_EXCEEDED\",\"storeId\":\"store-01\",\"cameraId\":\"store-01-entry\",\"entered\":45,\"exited\":8,\"currentOccupancy\":37,\"capacity\":40,\"timestamp\":\"2026-07-26T17:30:00+03:00\"}"
```

## Troubleshooting and security

- `N8N_AUTH_FAILED`: recreate/check the API key and confirm it belongs to this n8n instance.
- `N8N_UNAVAILABLE`: check Docker port publishing and use `host.docker.internal` from a containerized API.
- `N8N_TIMEOUT`: check n8n health and raise the timeout only after investigating slow workflows.
- `AUTOMATION_UNCONFIGURED`: supply the relevant API key or webhook secret.
- Back up the `n8n_data` volume and audit store according to retention policy. Encrypt backups, restrict filesystem/network access, rotate API keys and webhook secrets, use TLS outside localhost, and never put secrets in `VITE_*` variables.
