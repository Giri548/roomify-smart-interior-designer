const { readDb, writeDb } = require('../utils/storage');
const { validateDesign } = require('../utils/validators');
const { sendJson, parseJsonBody } = require('../middleware/cors');

async function handleDesignsRoutes(req, res, pathname, urlObj) {
  if (pathname === '/api/designs' && req.method === 'GET') {
    const db = readDb();
    let list = [...db.designs];
    const style = urlObj.searchParams.get('style');
    const room = urlObj.searchParams.get('room');
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();

    if (style && style !== 'All') {
      list = list.filter(d => d.category.toLowerCase() === style.toLowerCase());
    }
    if (room && room !== 'All') {
      list = list.filter(d => d.room.toLowerCase() === room.toLowerCase());
    }
    if (q) {
      list = list.filter(d =>
        d.title.toLowerCase().includes(q) ||
        d.designer.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
      );
    }
    return sendJson(res, 200, { designs: list });
  }

  if (pathname === '/api/designs' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const err = validateDesign(body);
    if (err) return sendJson(res, 400, { error: err });
    const db = readDb();
    const design = {
      id: `des-${Date.now()}`,
      title: body.title.trim(),
      category: body.category || 'Modern',
      room: body.room || 'Living Room',
      designer: body.designer || 'Studio Team',
      budget: Number(body.budget) || 12000,
      featured: Boolean(body.featured)
    };
    db.designs.unshift(design);
    writeDb(db);
    return sendJson(res, 201, { design });
  }

  if (pathname === '/api/saved-designs' && req.method === 'GET') {
    const db = readDb();
    const userId = urlObj.searchParams.get('userId');
    const saved = userId
      ? db.savedDesigns.filter(d => d.userId === userId)
      : db.savedDesigns;
    return sendJson(res, 200, { savedDesigns: saved });
  }

  if (pathname === '/api/saved-designs' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    if (!body.name || !body.name.trim()) {
      return sendJson(res, 400, { error: 'Saved design name is required.' });
    }
    const db = readDb();
    const item = {
      id: `saved-${Date.now()}`,
      userId: body.userId || 'user-claire',
      name: body.name.trim(),
      roomId: body.roomId || 'living-room',
      theme: body.theme || 'Luxury',
      wallColor: body.wallColor || 'sand-dune',
      flooring: body.flooring || 'white-oak',
      lighting: body.lighting || 'warm-chandelier',
      totalEstimate: Number(body.totalEstimate) || 0
    };
    db.savedDesigns.unshift(item);
    writeDb(db);
    return sendJson(res, 201, { savedDesign: item });
  }

  if (pathname.startsWith('/api/saved-designs/') && req.method === 'DELETE') {
    const id = decodeURIComponent(pathname.replace('/api/saved-designs/', ''));
    const db = readDb();
    const before = db.savedDesigns.length;
    db.savedDesigns = db.savedDesigns.filter(d => d.id !== id);
    if (db.savedDesigns.length === before) {
      return sendJson(res, 404, { error: 'Saved design not found.' });
    }
    writeDb(db);
    return sendJson(res, 200, { deleted: true, id });
  }

  return false;
}

module.exports = { handleDesignsRoutes };
