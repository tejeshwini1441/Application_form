const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  Position: String,
  file: String,
}, { timestamps: true });

const ApplicationModel=
module.exports = mongoose.model('JobApplication', jobApplicationSchema);

