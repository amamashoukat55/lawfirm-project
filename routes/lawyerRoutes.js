const express = require('express');
const Lawyer = require('../models/Lawyer');
const multer = require('multer');
const fs = require('fs');

const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir); // creates folder if missing
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ---------------------
// UPLOAD Lawyer Media (file)
// URL: /api/lawyers/upload
// Body → form-data → Key: file
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.status(200).json({ message: 'File uploaded successfully', file: req.file });
});


// CREATE Lawyer
router.post('/', async (req, res) => {
  try {
    const lawyer = new Lawyer(req.body);
    await lawyer.save();
    res.status(201).json(lawyer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// SEARCH lawyers by name or specialization
router.get('/search', async (req, res) => {
  const { q } = req.query;
  try {
    const lawyers = await Lawyer.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { specialization: { $regex: q, $options: 'i' } }
      ]
    });
    res.status(200).json(lawyers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ all Lawyers
router.get('/', async (req, res) => {
  try {
    const lawyers = await Lawyer.find();
    res.status(200).json(lawyers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ one Lawyer by ID
router.get('/:id', async (req, res) => {
  try {
    const lawyer = await Lawyer.findById(req.params.id);
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });
    res.status(200).json(lawyer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE Lawyer
router.put('/:id', async (req, res) => {
  try {
    const lawyer = await Lawyer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });
    res.status(200).json(lawyer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE Lawyer
router.delete('/:id', async (req, res) => {
  try {
    const lawyer = await Lawyer.findByIdAndDelete(req.params.id);
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });
    res.status(200).json({ message: 'Lawyer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
