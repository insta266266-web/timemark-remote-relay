# Timemark Remote Relay

Encrypted-room WebSocket relay connecting the Home and Work Android phones across any city or network.

- Zero secrets stored on the server.
- Phones derive `roomId = SHA-256("room:" + password)` locally and encrypt all commands and photos end-to-end with **AES-256-GCM**.
- Health check: `GET /health`
- WebSocket endpoint: `/ws?room=<hex>&role=home|work`

## Deploy on Cloudflare Workers (Recommended — Free, No Credit Card)
Uses SQLite-backed Durable Objects + WebSocket Hibernation API (`wrangler.toml` + `src/worker.js`).

1. Open https://dash.cloudflare.com and sign in.
2. Go to **Workers & Pages → Create → Import a repository** and select `insta266266-web/timemark-remote-relay`.
3. Click **Deploy** (Cloudflare auto-detects `wrangler.toml`).
4. Copy the generated `https://timemark-remote-relay.<your-subdomain>.workers.dev` URL and paste it in both phones under **إنترنت (سيرفر)**.

## Alternative: Node.js / Render
Also includes standalone `server.js` (`npm install && npm start`) and `render.yaml`.
