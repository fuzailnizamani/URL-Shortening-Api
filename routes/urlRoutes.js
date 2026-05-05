const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');
const redirectController = require('../controllers/redirectController');

// Route for shortening (POST)
router.post('/api/shorten', urlController.shortenUrl);

// The Catch-All Redirect Route (GET)
// This captures everything at the root: e.g., localhost:5000/aB34x
router.get('/:code', redirectController.redirect);

module.exports = router;