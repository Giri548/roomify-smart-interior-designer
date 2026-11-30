const test = require('node:test');
const assert = require('node:assert/strict');
const { signToken, verifyToken } = require('../middleware/auth');

test('signToken and verifyToken round-trip payload', () => {
  const token = signToken({ id: 'user-1', role: 'admin' });
  const decoded = verifyToken(token);
  assert.equal(decoded.id, 'user-1');
  assert.equal(decoded.role, 'admin');
});

test('verifyToken rejects tampered signatures', () => {
  const token = signToken({ id: 'user-1', role: 'user' });
  assert.equal(verifyToken(token + 'tampered'), null);
});
