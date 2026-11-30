const { readDb, writeDb } = require('../utils/storage');
const { isValidEmail, validateRegistration } = require('../utils/validators');
const { signToken, requireAuth } = require('../middleware/auth');
const { sendJson, parseJsonBody } = require('../middleware/cors');

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

async function handleAuthRoutes(req, res, pathname) {
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    if (!isValidEmail(body.email) || !body.password) {
      return sendJson(res, 400, { error: 'Valid email and password are required.' });
    }
    const db = readDb();
    const user = db.users.find(
      u => u.email.toLowerCase() === body.email.trim().toLowerCase() && u.password === body.password
    );
    if (!user) {
      return sendJson(res, 401, { error: 'Invalid credentials.' });
    }
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return sendJson(res, 200, { token, user: sanitizeUser(user) });
  }

  if (pathname === '/api/auth/register' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const err = validateRegistration(body);
    if (err) return sendJson(res, 400, { error: err });

    const db = readDb();
    if (db.users.some(u => u.email.toLowerCase() === body.email.trim().toLowerCase())) {
      return sendJson(res, 409, { error: 'Email is already registered.' });
    }
    const user = {
      id: `user-${Date.now()}`,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      password: body.password,
      role: 'user',
      preferredStyle: body.preferredStyle || 'Modern'
    };
    db.users.push(user);
    writeDb(db);
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return sendJson(res, 201, { token, user: sanitizeUser(user) });
  }

  if (pathname === '/api/auth/me' && req.method === 'GET') {
    const payload = requireAuth(req, res);
    if (!payload) return true;
    const db = readDb();
    const user = db.users.find(u => u.id === payload.id);
    if (!user) return sendJson(res, 404, { error: 'User not found.' });
    return sendJson(res, 200, { user: sanitizeUser(user) });
  }

  return false;
}

module.exports = { handleAuthRoutes };
