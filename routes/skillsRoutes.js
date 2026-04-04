const express = require('express');
const router = express.Router();
const { searchSkills, getCategories, getTrendingSkills, getAllSkills } = require('../controllers/skillsController');

// GET /api/skills/search?q=...
router.get('/search', searchSkills);

// GET /api/skills/categories
router.get('/categories', getCategories);

// GET /api/skills/trending?industry=...
router.get('/trending', getTrendingSkills);

// GET /api/skills/all?category=...
router.get('/all', getAllSkills);

module.exports = router;
