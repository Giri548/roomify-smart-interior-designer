const { readDb } = require('../utils/storage');
const { ALLOWED_STYLES } = require('../config/constants');
const { sendJson } = require('../middleware/cors');

async function handleAdminRoutes(req, res, pathname) {
  if (pathname === '/api/admin/stats' && req.method === 'GET') {
    const db = readDb();
    const byStyle = {};
    for (const style of ALLOWED_STYLES) {
      byStyle[style] = db.designs.filter(d => d.category === style).length;
    }
    return sendJson(res, 200, {
      totalUsers: db.users.length,
      totalCuratedDesigns: db.designs.length,
      totalSavedDesigns: db.savedDesigns.length,
      totalFurniture: db.furniture.length,
      totalRoomCategories: db.roomCategories.length,
      openEnquiries: db.enquiries.filter(e => e.status !== 'Resolved').length,
      designsByStyle: byStyle
    });
  }

  return false;
}

module.exports = { handleAdminRoutes };
