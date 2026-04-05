const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  location: {
    latitude: { type: Number },
    longitude: { type: Number }
  },
  issueType: { type: String, enum: ['pothole', 'garbage', 'streetlight', 'water-leakage', 'other'] },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  credibilityScore: { type: String, enum: ['Real', 'Duplicate', 'Suspicious'], default: 'Real' },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Issue', issueSchema);