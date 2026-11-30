const fs = require('fs');
const path = require('path');

const SEED_PATH = path.join(__dirname, '..', 'data', 'seed.json');
const RUNTIME_PATH = process.env.ROOMIFY_DB_PATH || path.join(__dirname, '..', 'data', 'runtime.json');

function ensureStore() {
  if (!fs.existsSync(RUNTIME_PATH)) {
    const seed = fs.readFileSync(SEED_PATH, 'utf8');
    fs.mkdirSync(path.dirname(RUNTIME_PATH), { recursive: true });
    fs.writeFileSync(RUNTIME_PATH, seed, 'utf8');
  }
}

function readDb() {
  ensureStore();
  return JSON.parse(fs.readFileSync(RUNTIME_PATH, 'utf8'));
}

function writeDb(data) {
  fs.mkdirSync(path.dirname(RUNTIME_PATH), { recursive: true });
  fs.writeFileSync(RUNTIME_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function resetDb() {
  const seed = JSON.parse(fs.readFileSync(SEED_PATH, 'utf8'));
  writeDb(seed);
  return seed;
}

module.exports = { readDb, writeDb, resetDb };
