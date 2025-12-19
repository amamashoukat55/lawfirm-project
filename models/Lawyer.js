// models/Lawyer.js
const mongoose = require('mongoose');

const lawyerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    specialization: {
      type: String,
      required: true,
      trim: true
    },
    experience: {
      type: Number,
      required: true,
      min: 0
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    image: {
      type: String, // store uploaded file name
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lawyer', lawyerSchema);
