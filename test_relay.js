'use strict';

const assert = require('assert');
const crypto = require('crypto');
const WebSocket = require('ws');
const { server, wss } = require('./server');

function waitForMessage(ws, predicate, timeoutMs = 3000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      ws.removeListener('message', handler);
      reject(new Error('Timed out waiting for message'));
    }, timeoutMs);

    function handler(data, isBinary) {
      if (predicate(data, isBinary)) {
        clearTimeout(timer);
        ws.removeListener('message', handler);
        resolve({ data, isBinary });
      }
    }
    ws.on('message', handler);
  });
}

async function run() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const roomId = crypto.createHash('sha256').update('room:test-secret-123').digest('hex');
  const wrongRoomId = crypto.createHash('sha256').update('room:wrong-secret').digest('hex');

  const home = new WebSocket(`ws://127.0.0.1:${port}/ws`);
  const work = new WebSocket(`ws://127.0.0.1:${port}/ws`);
  const outsider = new WebSocket(`ws://127.0.0.1:${port}/ws`);

  await Promise.all([
    new Promise((r) => home.once('open', r)),
    new Promise((r) => work.once('open', r)),
    new Promise((r) => outsider.once('open', r))
  ]);

  let outsiderReceivedAnything = false;
  outsider.on('message', (data) => {
    const text = data.toString('utf8');
    if (text.includes('capture') || text.includes('PHOTO')) outsiderReceivedAnything = true;
  });

  const homeRegPromise = waitForMessage(home, (d, b) => !b && JSON.parse(d).type === 'registered');
  home.send(JSON.stringify({ type: 'register', room: roomId, role: 'home' }));
  const homeReg = JSON.parse((await homeRegPromise).data.toString());
  assert.strictEqual(homeReg.role, 'home');

  const workRegPromise = waitForMessage(work, (d, b) => !b && JSON.parse(d).type === 'registered');
  work.send(JSON.stringify({ type: 'register', room: roomId, role: 'work' }));
  const workReg = JSON.parse((await workRegPromise).data.toString());
  assert.strictEqual(workReg.homeOnline, true);

  outsider.send(JSON.stringify({ type: 'register', room: wrongRoomId, role: 'work' }));

  // Test command forwarding (Work -> Home)
  const cmdPromise = waitForMessage(home, (d, b) => !b && JSON.parse(d).type === 'enc');
  const fakeCmd = JSON.stringify({ type: 'enc', payload: 'capture-encrypted' });
  work.send(fakeCmd);
  const receivedCmd = JSON.parse((await cmdPromise).data.toString());
  assert.strictEqual(receivedCmd.payload, 'capture-encrypted');

  // Test binary photo forwarding (Home -> Work)
  const fakePhoto = Buffer.from('PHOTO-BYTES-' + 'x'.repeat(2048));
  const photoPromise = waitForMessage(work, (d, b) => b === true);
  home.send(fakePhoto, { binary: true });
  const receivedPhoto = await photoPromise;
  assert.strictEqual(Buffer.compare(receivedPhoto.data, fakePhoto), 0);

  // Give outsider a moment to verify isolation
  await new Promise((r) => setTimeout(r, 100));
  assert.strictEqual(outsiderReceivedAnything, false, 'Room isolation violated!');

  home.close();
  work.close();
  outsider.close();
  wss.close();
  server.close();
  console.log('ALL RELAY TESTS PASSED');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
