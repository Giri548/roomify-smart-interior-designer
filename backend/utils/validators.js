const { ALLOWED_STYLES, ALLOWED_FURNITURE_CATEGORIES, ENQUIRY_STATUSES } = require('../config/constants');

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateRegistration(body) {
  if (!body || typeof body.name !== 'string' || body.name.trim().length < 2) {
    return 'Name must be at least 2 characters.';
  }
  if (!isValidEmail(body.email)) {
    return 'A valid email address is required.';
  }
  if (typeof body.password !== 'string' || body.password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return null;
}

function validateDesign(body) {
  if (!body || typeof body.title !== 'string' || !body.title.trim()) {
    return 'Design title is required.';
  }
  if (body.category && !ALLOWED_STYLES.includes(body.category)) {
    return `Category must be one of: ${ALLOWED_STYLES.join(', ')}`;
  }
  if (body.budget !== undefined && (Number.isNaN(Number(body.budget)) || Number(body.budget) < 0)) {
    return 'Budget must be a non-negative number.';
  }
  return null;
}

function validateFurniture(body) {
  if (!body || typeof body.name !== 'string' || !body.name.trim()) {
    return 'Furniture name is required.';
  }
  if (!ALLOWED_FURNITURE_CATEGORIES.includes(body.category)) {
    return `Category must be one of: ${ALLOWED_FURNITURE_CATEGORIES.join(', ')}`;
  }
  if (Number.isNaN(Number(body.price)) || Number(body.price) <= 0) {
    return 'Price must be greater than zero.';
  }
  return null;
}

function validateEnquiry(body) {
  if (!body || typeof body.name !== 'string' || !body.name.trim()) {
    return 'Name is required.';
  }
  if (!isValidEmail(body.email)) {
    return 'Valid email is required.';
  }
  if (typeof body.message !== 'string' || !body.message.trim()) {
    return 'Enquiry message is required.';
  }
  return null;
}

function isValidEnquiryStatus(status) {
  return ENQUIRY_STATUSES.includes(status);
}

module.exports = {
  isValidEmail,
  validateRegistration,
  validateDesign,
  validateFurniture,
  validateEnquiry,
  isValidEnquiryStatus
};
