const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidEmail, validateRegistration, validateDesign, validateFurniture, validateEnquiry } = require('../utils/validators');

test('isValidEmail validates addresses accurately', () => {
  assert.equal(isValidEmail('claire@roomify.design'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});

test('validateRegistration rejects short passwords', () => {
  assert.ok(validateRegistration({ name: 'Claire', email: 'c@r.com', password: '123' }));
  assert.equal(validateRegistration({ name: 'Claire', email: 'c@r.com', password: 'Password1' }), null);
});

test('validateDesign and validateFurniture enforce schemas', () => {
  assert.equal(validateDesign({ title: 'Nordic Loft', category: 'Scandinavian', budget: 9000 }), null);
  assert.equal(validateFurniture({ name: 'Oak Chair', category: 'Chairs', price: 450 }), null);
  assert.equal(validateEnquiry({ name: 'Alex', email: 'alex@mail.com', message: 'Need quote' }), null);
});
