function paginateItems(items, page = 1, limit = 12) {
  const safeLimit = Math.max(1, Math.min(100, Number(limit) || 12));
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.max(1, Math.min(totalPages, Number(page) || 1));
  const start = (safePage - 1) * safeLimit;
  return {
    data: items.slice(start, start + safeLimit),
    meta: { total, page: safePage, limit: safeLimit, totalPages }
  };
}

module.exports = { paginateItems };
