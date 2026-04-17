const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, 'cafe_valle.db');
const db = new Database(dbPath, { verbose: console.log });
db.pragma('journal_mode = WAL');

// Initialize schema if the database is newly created or empty
const initSchema = () => {
    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schema);
    console.log("Database schema initialized.");
};

// Check if tables exist, if not run init
const checkInit = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='configuracion'").get();
if (!checkInit) {
    initSchema();
}

module.exports = db;
