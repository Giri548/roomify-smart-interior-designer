const test = require('node:test');
const assert = require('node:assert/strict');
const { validateFurniture } = require('../utils/validators');

test('validateFurniture rejects invalid category or non-positive price', () => {
  assert.ok(validateFurniture({ name: 'Table', category: 'InvalidCat', price: 200 }));
  assert.ok(validateFurniture({ name: 'Table', category: 'Tables', price: 0 }));
});
