/**
 * Optional: migrate data from SQLite data/enquiries.db into MongoDB Atlas.
 * Usage:
 * 1) npm install sqlite3
 * 2) Set MONGO_URI in environment (or copy .env)
 * 3) node scripts/migrate_sqlite_to_mongo.js path/to/data/enquiries.db
 *
 * Backup everything before running.
 */
const sqlite3 = require('sqlite3').verbose();
const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('Set MONGO_URI in environment (or .env).');
  process.exit(1);
}

if (process.argv.length < 3) {
  console.error('Usage: node scripts/migrate_sqlite_to_mongo.js path/to/enquiries.db');
  process.exit(1);
}
const sqlitePath = process.argv[2];

async function migrate() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  const db = new sqlite3.Database(sqlitePath);
  db.all('SELECT * FROM enquiries', async (err, rows) => {
    if (err) {
      console.error('SQLite read error', err);
      process.exit(1);
    }
    console.log('Rows to migrate:', rows.length);
    for (const r of rows) {
      const doc = {
        first_name: r.first_name || '',
        middle_name: r.middle_name || '',
        last_name: r.last_name || '',
        class: r.class || '',
        college_school: r.college_school || '',
        last_year_percent: r.last_year_percent || '',
        medium: parsePossibleJsonArray(r.medium),
        dob: r.dob || '',
        mobile_parent: r.mobile_parent || '',
        mobile_student: r.mobile_student || '',
        whatsapp: r.whatsapp || '',
        father_occupation: r.father_occupation || '',
        address: r.address || '',
        foundation: parsePossibleJsonArray(r.foundation),
        courses: parsePossibleJsonArray(r.courses),
        known_by: parsePossibleJsonArray(r.known_by),
        remark: r.remark || '',
        counselling_points: parsePossibleJsonArray(r.counselling_points),
        parent_feedback: r.parent_feedback || '',
        counselling_notices: parsePossibleJsonArray(r.counselling_notices),
        created_at: r.created_at ? new Date(r.created_at) : new Date()
      };
      await Enquiry.create(doc);
    }
    console.log('Migration complete.');
    process.exit(0);
  });
}

function parsePossibleJsonArray(v) {
  if (!v) return [];
  try {
    const p = JSON.parse(v);
    if (Array.isArray(p)) return p;
    return [p];
  } catch (e) {
    return String(v).split(',').map(s => s.trim()).filter(Boolean);
  }
}

migrate().catch(err => { console.error(err); process.exit(1); });