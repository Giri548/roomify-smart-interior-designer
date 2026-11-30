const { readDb, writeDb } = require('../utils/storage');
const { validateFurniture } = require('../utils/validators');
const { sendJson, parseJsonBody } = require('../middleware/cors');

async function handleFurnitureRoutes(req, res, pathname, urlObj) {
  if (pathname === '/api/furniture' && req.method === 'GET') {
    const db = readDb();
    const category = urlObj.searchParams.get('category');
    const items = category && category !== 'All'
      ? db.furniture.filter(f => f.category.toLowerCase() === category.toLowerCase())
      : db.furniture;
    return sendJson(res, 200, { furniture: items });
  }

  if (pathname === '/api/furniture' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const err = validateFurniture(body);
    if (err) return sendJson(res, 400, { error: err });
    const db = readDb();
    const item = {
      id: `furn-${Date.now()}`,
      name: body.name.trim(),
      category: body.category,
      material: body.material || 'Curated Finish',
      price: Number(body.price)
    };
    db.furniture.unshift(item);
    writeDb(db);
    return sendJson(res, 201, { furniture: item });
  }

  if (pathname.startsWith('/api/furniture/') && req.method === 'DELETE') {
    const id = decodeURIComponent(pathname.replace('/api/furniture/', ''));
    const db = readDb();
    const before = db.furniture.length;
    db.furniture = db.furniture.filter(f => f.id !== id);
    if (db.furniture.length === before) {
      return sendJson(res, 404, { error: 'Furniture item not found.' });
    }
    writeDb(db);
    return sendJson(res, 200, { deleted: true, id });
  }

  return false;
}

module.exports = { handleFurnitureRoutes };
