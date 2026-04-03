const express = require('express');
const router = express.Router();
const { searchSkills } = require('../controllers/skillsController');

// GET /api/skills/search?q=...
router.get('/search', searchSkills);

module.exports = router;
