import Database from 'better-sqlite3';

const dbPath = process.env.DB_PATH || './db/mydatabase.sqlite';

// افتح أو أنشئ قاعدة البيانات
const db = new Database(dbPath, { verbose: console.log });

export default db;
