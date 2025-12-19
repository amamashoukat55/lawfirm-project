const express = require('express');
const router = express.Router();

// Example: Serve some static media
router.get('/', (req, res) => {
    res.json({ message: 'Media route working!' });
});

module.exports = router;
