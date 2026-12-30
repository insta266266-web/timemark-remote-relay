'use strict';

const http = require('http');
const os = require('os');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = parseInt(process.env.PORT || '8080', 10);
const MAX_PAYLOAD_BYTES = 15 * 1024 * 1024; // 15 MB max encrypted photo frame
const HEARTBEAT_INTERVAL_MS = 20000;

/**
 * rooms: Map<roomId, { home: Set<WebSocket>, work: Set<WebSocket> }>
 *
 * Security model:
 * - Both phones derive roomId = SHA-256("room:" + password) locally.
 * - Both phones encrypt command and photo payloads with AES-256-GCM using
 *   a key derived from the password.
 * - This relay never sees the password or plaintext photos/commands.
 */
const rooms = new Map();

function getRoom(roomId) {
  let room = rooms.get(roomId);
  if (!room) {
    room = { home: new Set(), work: new Set() };
    rooms.set(roomId, room);
  }
  return room;
}

function cleanupRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  if (room.home.size === 0 && room.work.size === 0) {
    rooms.delete(roomId);
  }
}

function safeSend(ws, data, isBinary = false) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(data, { binary: isBinary }, (err) => {
      if (err) {
        try { ws.terminate(); } catch (_) {}
      }
    });
  }
}

function notifyPresence(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  const presence = JSON.stringify({
    type: 'presence',
    homeOnline: room.home.size > 0,
    workOnline: room.work.size > 0,
    ts: Date.now()
  });
  for (const ws of room.home) safeSend(ws, presence);
  for (const ws of room.work) safeSend(ws, presence);
}

const server = http.createServer((req, res) => {
  if (req.url === '/health' || req.url === '/') {
    let homeCount = 0;
    let workCount = 0;
    for (const r of rooms.values()) {
      homeCount += r.home.size;
      workCount += r.work.size;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      ok: true,
      service: 'timemark-remote-relay',
      rooms: rooms.size,
      homeConnections: homeCount,
      workConnections: workCount,
      uptimeSec: Math.floor(process.uptime())
    }));
    return;
  }
  res.writeHead(404);
  res.end('Not found');
});

const wss = new WebSocketServer({
  server,
  maxPayload: MAX_PAYLOAD_BYTES,
  perMessageDeflate: false // photos are already JPEG + encrypted
});

wss.on('connection', (ws, req) => {
  ws.isAlive = true;
  ws.roomId = null;
  ws.role = null;

  // Allow optional query-param registration: ws://host:8080/ws?room=...&role=home
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const qRoom = url.searchParams.get('room');
    const qRole = url.searchParams.get('role');
    if (qRoom && (qRole === 'home' || qRole === 'work')) {
      registerClient(ws, qRoom, qRole);
    }
  } catch (_) {}

  ws.on('pong', () => {
    ws.isAlive = true;
  });

  ws.on('message', (data, isBinary) => {
    ws.isAlive = true;

    // Handle initial register/ping JSON messages
    if (!isBinary) {
      const text = data.toString('utf8');
      let parsed = null;
      try {
        parsed = JSON.parse(text);
      } catch (_) {}

      if (parsed && parsed.type === 'register') {
        const roomId = String(parsed.room || '').trim();
        const role = String(parsed.role || '').trim();
        if (!/^[a-f0-9]{16,128}$/i.test(roomId) || (role !== 'home' && role !== 'work')) {
          safeSend(ws, JSON.stringify({ type: 'error', message: 'invalid_registration' }));
          ws.close(1008, 'invalid_registration');
          return;
        }
        registerClient(ws, roomId, role);
        return;
      }

      if (parsed && parsed.type === 'ping') {
        safeSend(ws, JSON.stringify({ type: 'pong', ts: Date.now() }));
        return;
      }
    }

    if (!ws.roomId || !ws.role) {
      safeSend(ws, JSON.stringify({ type: 'error', message: 'not_registered' }));
      return;
    }

    const room = rooms.get(ws.roomId);
    if (!room) return;

    // Relay encrypted command/status/photo directly to opposite role
    const targets = ws.role === 'work' ? room.home : room.work;
    if (targets.size === 0 && ws.role === 'work') {
      safeSend(ws, JSON.stringify({ type: 'peer_offline', role: 'home' }));
      return;
    }

    for (const peer of targets) {
      safeSend(peer, data, isBinary);
    }
  });

  ws.on('close', () => {
    unregisterClient(ws);
  });

  ws.on('error', () => {
    unregisterClient(ws);
  });
});

function registerClient(ws, roomId, role) {
  if (!/^[a-f0-9]{16,128}$/i.test(roomId) || (role !== 'home' && role !== 'work')) {
    return;
  }
  unregisterClient(ws);
  ws.roomId = roomId;
  ws.role = role;
  const room = getRoom(roomId);
  room[role].add(ws);
  safeSend(ws, JSON.stringify({
    type: 'registered',
    role,
    homeOnline: room.home.size > 0,
    workOnline: room.work.size > 0,
    ts: Date.now()
  }));
  notifyPresence(roomId);
}

function unregisterClient(ws) {
  if (!ws.roomId || !ws.role) return;
  const roomId = ws.roomId;
  const role = ws.role;
  const room = rooms.get(roomId);
  if (room && room[role]) {
    room[role].delete(ws);
  }
  ws.roomId = null;
  ws.role = null;
  notifyPresence(roomId);
  cleanupRoom(roomId);
}

const heartbeatTimer = setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) {
      try { ws.terminate(); } catch (_) {}
      continue;
    }
    ws.isAlive = false;
    try { ws.ping(); } catch (_) {}
  }
}, HEARTBEAT_INTERVAL_MS);

wss.on('close', () => clearInterval(heartbeatTimer));

function getLocalIps() {
  const ips = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const info of ifaces[name] || []) {
      if (info.family === 'IPv4' && !info.internal) {
        ips.push(info.address);
      }
    }
  }
  return ips;
}

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Timemark Remote Relay running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    const ips = getLocalIps();
    if (ips.length > 0) {
      console.log(`LAN WebSocket URL: ws://${ips[0]}:${PORT}/ws`);
    }
  });
}

module.exports = { server, wss };
