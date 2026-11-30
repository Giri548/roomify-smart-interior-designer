const { readDb, writeDb } = require('../utils/storage');
const { validateEnquiry, isValidEnquiryStatus } = require('../utils/validators');
const { sendJson, parseJsonBody } = require('../middleware/cors');

async function handleEnquiriesRoutes(req, res, pathname) {
  if (pathname === '/api/enquiries' && req.method === 'GET') {
    const db = readDb();
    return sendJson(res, 200, { enquiries: db.enquiries });
  }

  if (pathname === '/api/enquiries' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const err = validateEnquiry(body);
    if (err) return sendJson(res, 400, { error: err });
    const db = readDb();
    const enquiry = {
      id: `enq-${Date.now()}`,
      name: body.name.trim(),
      email: body.email.trim(),
      subject: body.subject || 'Consultation Request',
      message: body.message.trim(),
      status: 'New',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    db.enquiries.unshift(enquiry);
    writeDb(db);
    return sendJson(res, 201, { enquiry });
  }

  if (pathname.startsWith('/api/enquiries/') && req.method === 'PATCH') {
    const id = decodeURIComponent(pathname.replace('/api/enquiries/', ''));
    const body = await parseJsonBody(req);
    if (!isValidEnquiryStatus(body.status)) {
      return sendJson(res, 400, { error: 'Invalid enquiry status.' });
    }
    const db = readDb();
    const item = db.enquiries.find(e => e.id === id);
    if (!item) return sendJson(res, 404, { error: 'Enquiry not found.' });
    item.status = body.status;
    writeDb(db);
    return sendJson(res, 200, { enquiry: item });
  }

  return false;
}

module.exports = { handleEnquiriesRoutes };
