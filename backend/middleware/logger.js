function logRequest(req, res, startMs) {
  const durationMs = Date.now() - startMs;
  const entry = {
    time: new Date().toISOString(),
    method: req.method,
    url: req.url,
    status: res.statusCode,
    durationMs
  };
  return JSON.stringify(entry);
}

module.exports = { logRequest };
