const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  first_name: { type: String, default: '' },
  middle_name: { type: String, default: '' },
  last_name: { type: String, default: '' },
  class: { type: String, default: '' },
  college_school: { type: String, default: '' },
  last_year_percent: { type: String, default: '' },

  medium: { type: [String], default: [] },

  dob: { type: String, default: '' },
  mobile_parent: { type: String, default: '' },
  mobile_student: { type: String, default: '' },
  whatsapp: { type: String, default: '' },
  father_occupation: { type: String, default: '' },
  address: { type: String, default: '' },

  foundation: { type: [String], default: [] },
  courses: { type: [String], default: [] },

  known_by: { type: [String], default: [] },
  remark: { type: String, default: '' },

  counselling_points: { type: [String], default: [] },
  parent_feedback: { type: String, default: '' },
  counselling_notices: { type: [String], default: [] },

  created_at: { type: Date, default: () => new Date() }
}, {
  collection: 'enquiries'
});

module.exports = mongoose.model('Enquiry', EnquirySchema);