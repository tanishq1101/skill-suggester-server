const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/history
router.get('/', (req, res) => {
    try {
        const history = db.getHistory();
        const requestedLimit = Number(req.query.limit);
        const limit = Number.isFinite(requestedLimit)
            ? Math.min(Math.max(Math.floor(requestedLimit), 1), 100)
            : 20;

        res.json(history.slice().reverse().slice(0, limit));
    } catch (error) {
        console.error('[History] Error:', error);
        res.status(500).json({ error: 'Failed to retrieve history' });
    }
});

module.exports = router;
