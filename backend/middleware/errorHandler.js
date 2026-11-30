function formatApiError(statusCode, message, details = null) {
  const payload = {
    ok: false,
    statusCode,
    error: message,
    timestamp: new Date().toISOString()
  };
  if (details) payload.details = details;
  return payload;
}

module.exports = { formatApiError };
