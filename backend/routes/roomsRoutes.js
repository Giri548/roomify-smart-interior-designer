const { readDb, writeDb } = require('../utils/storage');
const { sendJson, parseJsonBody } = require('../middleware/cors');

async function handleRoomsRoutes(req, res, pathname) {
  if (pathname === '/api/rooms' && req.method === 'GET') {
    const db = readDb();
    return sendJson(res, 200, { rooms: db.roomCategories });
  }

  if (pathname === '/api/rooms' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    if (!body.name || !body.name.trim()) {
      return sendJson(res, 400, { error: 'Room name is required.' });
    }
    const db = readDb();
    const room = {
      id: body.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      name: body.name.trim(),
      dimensions: body.dimensions || '16 × 14 ft',
      designCount: Number(body.designCount) || 1,
      image: body.image || ''
    };
    db.roomCategories.push(room);
    writeDb(db);
    return sendJson(res, 201, { room });
  }

  if (pathname.startsWith('/api/rooms/') && req.method === 'DELETE') {
    const id = decodeURIComponent(pathname.replace('/api/rooms/', ''));
    const db = readDb();
    const before = db.roomCategories.length;
    db.roomCategories = db.roomCategories.filter(r => r.id !== id);
    if (db.roomCategories.length === before) {
      return sendJson(res, 404, { error: 'Room category not found.' });
    }
    writeDb(db);
    return sendJson(res, 200, { deleted: true, id });
  }

  return false;
}

module.exports = { handleRoomsRoutes };
