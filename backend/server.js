const http = require('http');
const fs = require('fs');
const path = require('path');
const { PORT, HOST } = require('./config/constants');
const { setCorsHeaders, sendJson } = require('./middleware/cors');
const { handleAuthRoutes } = require('./routes/authRoutes');
const { handleRoomsRoutes } = require('./routes/roomsRoutes');
const { handleDesignsRoutes } = require('./routes/designsRoutes');
const { handleFurnitureRoutes } = require('./routes/furnitureRoutes');
const { handleEnquiriesRoutes } = require('./routes/enquiriesRoutes');
const { handleAdminRoutes } = require('./routes/adminRoutes');

const FRONTEND_DIR = path.resolve(__dirname, '..', 'frontend');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

function serveStaticFrontend(req, res, pathname) {
  const target = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.resolve(FRONTEND_DIR, '.' + target);
  if (!resolved.startsWith(FRONTEND_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(resolved, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

function createAppServer() {
  return http.createServer(async (req, res) => {
    try {
      setCorsHeaders(res);
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
      }

      const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const pathname = urlObj.pathname;

      if (pathname === '/api/health' && req.method === 'GET') {
        return sendJson(res, 200, { status: 'ok', service: 'roomify-backend', timestamp: new Date().toISOString() });
      }

      if (pathname.startsWith('/api/')) {
        const handlers = [
          handleAuthRoutes,
          handleRoomsRoutes,
          handleDesignsRoutes,
          handleFurnitureRoutes,
          handleEnquiriesRoutes,
          handleAdminRoutes
        ];
        for (const handler of handlers) {
          const handled = await handler(req, res, pathname, urlObj);
          if (handled !== false) return;
        }
        return sendJson(res, 404, { error: `Unknown API route: ${req.method} ${pathname}` });
      }

      serveStaticFrontend(req, res, pathname);
    } catch (err) {
      sendJson(res, 500, { error: err.message || 'Internal server error' });
    }
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, HOST, () => {
    console.log(`Roomify backend & frontend server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = { createAppServer };
