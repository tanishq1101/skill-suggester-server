const skillsEngine = require('../services/skillsEngine');

/**
 * GET /api/skills/search?q=...&limit=...
 */
const searchSkills = (req, res) => {
    try {
        const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
        const limit = Number.isFinite(Number(req.query.limit)) ? Number(req.query.limit) : 6;

        if (!query) return res.json([]);

        const matches = skillsEngine.searchSkills(query, limit);
        res.json(matches);
    } catch (error) {
        console.error('[Skills] Search Error:', error);
        res.status(500).json({ error: 'Failed to search skills', details: error.message });
    }
};

/**
 * GET /api/skills/categories
 * Returns all unique categories with skill counts
 */
const getCategories = (req, res) => {
    try {
        const categories = skillsEngine.getCategories();
        res.json(categories);
    } catch (error) {
        console.error('[Skills] Categories Error:', error);
        res.status(500).json({ error: 'Failed to get categories', details: error.message });
    }
};

/**
 * GET /api/skills/trending?industry=...
 * Returns trending / most-relevant skills for an industry
 */
const getTrendingSkills = (req, res) => {
    try {
        const industry = typeof req.query.industry === 'string' ? req.query.industry.trim() : '';
        const trending = skillsEngine.getTrendingSkills(industry);
        res.json(trending);
    } catch (error) {
        console.error('[Skills] Trending Error:', error);
        res.status(500).json({ error: 'Failed to get trending skills', details: error.message });
    }
};

/**
 * GET /api/skills/all?category=...
 * Returns all skills, optionally filtered by category
 */
const getAllSkills = (req, res) => {
    try {
        const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
        const skills = skillsEngine.getAllSkills(category);
        res.json(skills);
    } catch (error) {
        console.error('[Skills] All Skills Error:', error);
        res.status(500).json({ error: 'Failed to get all skills', details: error.message });
    }
};

module.exports = { searchSkills, getCategories, getTrendingSkills, getAllSkills };
