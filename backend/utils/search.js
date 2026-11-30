function searchRecords(records, query, fields = ['title', 'category', 'room']) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return records;
  return records.filter(item =>
    fields.some(field => String(item[field] || '').toLowerCase().includes(q))
  );
}

module.exports = { searchRecords };
