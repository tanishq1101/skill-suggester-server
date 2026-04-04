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

// DELETE /api/history — clear all history
router.delete('/', (req, res) => {
    try {
        if (typeof db.clearHistory === 'function') {
            db.clearHistory();
            res.json({ success: true, message: 'History cleared.' });
        } else {
            res.status(501).json({ error: 'Clear history not supported by current DB adapter.' });
        }
    } catch (error) {
        console.error('[History] Clear Error:', error);
        res.status(500).json({ error: 'Failed to clear history' });
    }
});

// GET /api/history/stats — aggregate statistics
router.get('/stats', (req, res) => {
    try {
        const history = db.getHistory();
        if (!history.length) return res.json({ totalAnalyses: 0, topIndustries: [], topSkills: [] });

        const industryCounts = {};
        const skillCounts = {};

        history.forEach(item => {
            const ind = item.input?.industry;
            if (ind) industryCounts[ind] = (industryCounts[ind] || 0) + 1;

            (item.matchedSkills || []).forEach(s => {
                const name = typeof s === 'string' ? s : s.name;
                if (name) skillCounts[name] = (skillCounts[name] || 0) + 1;
            });
        });

        const topIndustries = Object.entries(industryCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({ name, count }));

        const topSkills = Object.entries(skillCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([name, count]) => ({ name, count }));

        res.json({ totalAnalyses: history.length, topIndustries, topSkills });
    } catch (error) {
        console.error('[History] Stats Error:', error);
        res.status(500).json({ error: 'Failed to compute stats' });
    }
});

module.exports = router;
