# Timemark Remote Relay

Lightweight Node.js WebSocket relay for connecting the Home and Work Android phones across any city or network.

- Zero secrets stored on the server.
- Phones derive `roomId = SHA-256("room:" + password)` locally and encrypt all commands and photos end-to-end with **AES-256-GCM**.
- Health check endpoint: `GET /health`
- WebSocket endpoint: `/ws`

## Deploy on Render.com (Free)
1. Sign in at https://render.com with GitHub.
2. Click **New + → Blueprint** (or **Web Service**) and select this repository.
3. Click **Apply / Deploy**.
4. Copy the generated `https://...onrender.com` URL and paste it in both phones under **إنترنت (سيرفر)**.
