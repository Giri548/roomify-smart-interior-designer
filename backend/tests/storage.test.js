const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

process.env.ROOMIFY_DB_PATH = path.join(os.tmpdir(), `roomify-storage-${Date.now()}.json`);
const { readDb, writeDb, resetDb } = require('../utils/storage');

test('storage initializes, mutates, and resets cleanly', () => {
  const initial = resetDb();
  assert.ok(initial.roomCategories.length === 6);
  initial.enquiries.push({ id: 'enq-test', name: 'Test', email: 't@t.com', message: 'Hi', status: 'New' });
  writeDb(initial);
  assert.equal(readDb().enquiries.some(e => e.id === 'enq-test'), true);
  resetDb();
  if (fs.existsSync(process.env.ROOMIFY_DB_PATH)) fs.unlinkSync(process.env.ROOMIFY_DB_PATH);
});
