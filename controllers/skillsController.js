const skillsEngine = require('../services/skillsEngine');

/**
 * GET /api/skills/search?q=...
 * Search/autocomplete for skills
 */
const searchSkills = (req, res) => {
    try {
        const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
        const limit = Number.isFinite(Number(req.query.limit))
            ? Number(req.query.limit)
            : 6;

        if (!query) {
            return res.json([]);
        }

        const matches = skillsEngine.searchSkills(query, limit);
        res.json(matches);

    } catch (error) {
        console.error('[Skills] Search Error:', error);
        res.status(500).json({
            error: 'Failed to search skills',
            details: error.message
        });
    }
};

module.exports = { searchSkills };
