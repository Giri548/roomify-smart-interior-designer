const test = require('node:test');
const assert = require('node:assert/strict');
const seed = require('../data/seed.json');

test('seed dataset contains all 6 core room categories', () => {
  const names = seed.roomCategories.map(r => r.name);
  for (const expected of ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office Room', 'Dining Room']) {
    assert.ok(names.includes(expected), `Missing room: ${expected}`);
  }
});
