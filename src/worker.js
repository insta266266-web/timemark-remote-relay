import { DurableObject } from "cloudflare:workers";
import { APP_HTML, MANIFEST_JSON, ICON_SVG } from "./webapp.js";

const ROOM_RE = /^[a-f0-9]{16,128}$/i;

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function safeSend(ws, data) {
  try {
    ws.send(data);
    return true;
  } catch (_) {
    try {
      ws.close(1011, "send_failed");
    } catch (_) {}
    return false;
  }
}

export class RelayRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // Reply to app heartbeat pings automatically at the edge without waking the DO
    if (typeof WebSocketRequestResponsePair !== "undefined") {
      this.ctx.setWebSocketAutoResponse(
        new WebSocketRequestResponsePair('{"type":"ping"}', '{"type":"pong"}')
      );
    }
  }

  getCounts(excludeWs = null) {
    const homes = this.ctx.getWebSockets("home").filter((s) => s !== excludeWs);
    const works = this.ctx.getWebSockets("work").filter((s) => s !== excludeWs);
    return { homes, works, homeOnline: homes.length > 0, workOnline: works.length > 0 };
  }

  broadcastPresence(excludeWs = null) {
    const { homes, works, homeOnline, workOnline } = this.getCounts(excludeWs);
    const msg = JSON.stringify({
      type: "presence",
      homeOnline,
      workOnline,
      ts: Date.now(),
    });
    for (const s of homes) safeSend(s, msg);
    for (const s of works) safeSend(s, msg);
  }

  getRole(ws) {
    try {
      const att = ws.deserializeAttachment();
      if (att && (att.role === "home" || att.role === "work")) return att.role;
    } catch (_) {}
    try {
      const tags = this.ctx.getTags(ws);
      if (tags.includes("home")) return "home";
      if (tags.includes("work")) return "work";
    } catch (_) {}
    return null;
  }

  async fetch(request) {
    const upgradeHeader = request.headers.get("Upgrade") || "";
    if (upgradeHeader.toLowerCase() !== "websocket") {
      const { homeOnline, workOnline } = this.getCounts();
      return jsonResponse({ ok: true, service: "timemark-remote-cloudflare-room", homeOnline, workOnline });
    }

    const url = new URL(request.url);
    const role = url.searchParams.get("role");
    if (role !== "home" && role !== "work") {
      return jsonResponse({ error: "invalid_role" }, 400);
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    this.ctx.acceptWebSocket(server, [role]);
    try {
      server.serializeAttachment({ role });
    } catch (_) {}

    const { homeOnline, workOnline } = this.getCounts();
    safeSend(
      server,
      JSON.stringify({
        type: "registered",
        role,
        homeOnline,
        workOnline,
        ts: Date.now(),
      })
    );
    this.broadcastPresence();

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    const role = this.getRole(ws);
    if (!role) return;

    if (typeof message === "string") {
      let parsed = null;
      try {
        parsed = JSON.parse(message);
      } catch (_) {}

      if (parsed && parsed.type === "ping") {
        safeSend(ws, JSON.stringify({ type: "pong", ts: Date.now() }));
        return;
      }

      if (parsed && parsed.type === "register") {
        const { homeOnline, workOnline } = this.getCounts();
        safeSend(
          ws,
          JSON.stringify({
            type: "registered",
            role,
            homeOnline,
            workOnline,
            ts: Date.now(),
          })
        );
        this.broadcastPresence();
        return;
      }
    }

    const targetTag = role === "work" ? "home" : "work";
    const targets = this.ctx.getWebSockets(targetTag);

    if (targets.length === 0) {
      if (role === "work") {
        safeSend(ws, JSON.stringify({ type: "peer_offline", role: "home" }));
      }
      return;
    }

    for (const peer of targets) {
      safeSend(peer, message);
    }
  }

  async webSocketClose(ws) {
    this.broadcastPresence(ws);
  }

  async webSocketError(ws) {
    this.broadcastPresence(ws);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const upgradeHeader = request.headers.get("Upgrade") || "";

    if (upgradeHeader.toLowerCase() !== "websocket") {
      switch (url.pathname) {
        case "/health":
          return jsonResponse({
            ok: true,
            service: "timemark-remote-relay",
            runtime: "cloudflare-workers",
            webApp: true,
          });
        case "/manifest.json":
          return new Response(MANIFEST_JSON, {
            status: 200,
            headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
          });
        case "/icon.svg":
          return new Response(ICON_SVG, {
            status: 200,
            headers: {
              "Content-Type": "image/svg+xml; charset=utf-8",
              "Cache-Control": "public, max-age=86400",
            },
          });
        case "/":
        case "/index.html":
          return new Response(APP_HTML, {
            status: 200,
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-cache",
            },
          });
        default:
          return new Response("Not found", { status: 404 });
      }
    }

    const room = (url.searchParams.get("room") || "").trim();
    const role = (url.searchParams.get("role") || "").trim();

    if (!ROOM_RE.test(room) || (role !== "home" && role !== "work")) {
      return jsonResponse({ error: "invalid_room_or_role" }, 400);
    }

    const id = env.RELAY_ROOM.idFromName(room);
    const stub = env.RELAY_ROOM.get(id);
    return stub.fetch(request);
  },
};
