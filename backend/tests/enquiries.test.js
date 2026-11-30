const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidEnquiryStatus } = require('../utils/validators');

test('isValidEnquiryStatus accepts only documented statuses', () => {
  assert.equal(isValidEnquiryStatus('New'), true);
  assert.equal(isValidEnquiryStatus('In Review'), true);
  assert.equal(isValidEnquiryStatus('Resolved'), true);
  assert.equal(isValidEnquiryStatus('Archived'), false);
});
