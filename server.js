require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const Enquiry = require('./models/Enquiry');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('MONGO_URI not set. Copy .env.example to .env and set MONGO_URI.');
  process.exit(1);
}

mongoose.set('strictQuery', false);
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Create enquiry
app.post('/api/enquiries', async (req, res) => {
  try {
    const data = req.body || {};
    const doc = {
      first_name: data.first_name || '',
      middle_name: data.middle_name || '',
      last_name: data.last_name || '',
      class: data.class || '',
      college_school: data.college_school || '',
      last_year_percent: data.last_year_percent || '',
      medium: Array.isArray(data.medium) ? data.medium : (data.medium ? [data.medium] : []),
      dob: data.dob || '',
      mobile_parent: data.mobile_parent || '',
      mobile_student: data.mobile_student || '',
      whatsapp: data.whatsapp || '',
      father_occupation: data.father_occupation || '',
      address: data.address || '',
      foundation: Array.isArray(data.foundation) ? data.foundation : (data.foundation ? [data.foundation] : []),
      courses: Array.isArray(data.courses) ? data.courses : (data.courses ? [data.courses] : []),
      known_by: Array.isArray(data.known_by) ? data.known_by : (data.known_by ? [data.known_by] : []),
      remark: data.remark || '',
      counselling_points: Array.isArray(data.counselling_points) ? data.counselling_points : (data.counselling_points ? [data.counselling_points] : []),
      parent_feedback: data.parent_feedback || '',
      counselling_notices: Array.isArray(data.counselling_notices) ? data.counselling_notices : (data.counselling_notices ? [data.counselling_notices] : [])
    };

    const created = await Enquiry.create(doc);
    res.json({ success: true, id: created._id });
  } catch (err) {
    console.error('Create enquiry error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// List enquiries (+ optional search q)
app.get('/api/enquiries', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    const filter = {};
    if (q) {
      const re = new RegExp(q, 'i');
      filter.$or = [
        { first_name: re },
        { last_name: re },
        { mobile_student: re },
        { mobile_parent: re },
        { class: re }
      ];
    }
    const rows = await Enquiry.find(filter).sort({ created_at: -1 }).limit(500).lean();
    res.json(rows);
  } catch (err) {
    console.error('List enquiries error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Get single
app.get('/api/enquiries/:id', async (req, res) => {
  try {
    const row = await Enquiry.findById(req.params.id).lean();
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (err) {
    console.error('Get enquiry error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});