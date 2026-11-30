const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const tempDbPath = path.join(os.tmpdir(), `roomify-test-${Date.now()}.json`);
process.env.ROOMIFY_DB_PATH = tempDbPath;

const { createAppServer } = require('../server');
const { resetDb } = require('../utils/storage');

let server;
let baseUrl;

test.before(async () => {
  resetDb();
  server = createAppServer();
  await new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise(resolve => server.close(resolve));
  if (fs.existsSync(tempDbPath)) fs.unlinkSync(tempDbPath);
});

test('GET /api/health returns ok status', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, 'ok');
  assert.equal(data.service, 'roomify-backend');
});

test('POST /api/auth/login and GET /api/auth/me authenticate demo user', async () => {
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'claire@roomify.design', password: 'Claire@123' })
  });
  assert.equal(loginRes.status, 200);
  const loginData = await loginRes.json();
  assert.ok(loginData.token);
  assert.equal(loginData.user.email, 'claire@roomify.design');

  const meRes = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Authorization: `Bearer ${loginData.token}` }
  });
  assert.equal(meRes.status, 200);
  const meData = await meRes.json();
  assert.equal(meData.user.id, 'user-claire');
});

test('GET /api/designs filters by style', async () => {
  const res = await fetch(`${baseUrl}/api/designs?style=Luxury`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.designs.length >= 1);
  assert.ok(data.designs.every(d => d.category === 'Luxury'));
});

test('POST and DELETE /api/saved-designs persists custom designs', async () => {
  const createRes = await fetch(`${baseUrl}/api/saved-designs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: 'user-claire',
      name: 'Test Travertine Study',
      roomId: 'office-room',
      theme: 'Modern',
      totalEstimate: 3200
    })
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.savedDesign.name, 'Test Travertine Study');

  const delRes = await fetch(`${baseUrl}/api/saved-designs/${created.savedDesign.id}`, {
    method: 'DELETE'
  });
  assert.equal(delRes.status, 200);
});

test('GET /api/admin/stats returns aggregated metrics', async () => {
  const res = await fetch(`${baseUrl}/api/admin/stats`);
  assert.equal(res.status, 200);
  const stats = await res.json();
  assert.ok(stats.totalUsers >= 2);
  assert.ok(stats.totalRoomCategories === 6);
});
