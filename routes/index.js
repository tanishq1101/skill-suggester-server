const express = require('express');
const router = express.Router();

const analyzeRoutes = require('./analyzeRoutes');
const skillsRoutes = require('./skillsRoutes');
const historyRoutes = require('./historyRoutes');

// Mount route modules
router.use('/', analyzeRoutes);          // /api/analyze
router.use('/skills', skillsRoutes);     // /api/skills/search
router.use('/history', historyRoutes);   // /api/history

module.exports = router;
