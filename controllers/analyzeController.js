const skillsEngine = require('../services/skillsEngine');
const dataService = require('../services/dataService');
const db = require('../config/db');

const MAX_TEXT_LENGTH = 120;
const MAX_SKILLS_LENGTH = 1200;
const MAX_BIO_LENGTH = 2000;

function sanitizeText(value, maxLength = MAX_TEXT_LENGTH) {
    if (typeof value !== 'string') return '';
    return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function normalizeSkillsInput(skills) {
    if (Array.isArray(skills)) {
        return skills.map(s => sanitizeText(String(s), 80)).filter(Boolean).join(', ');
    }
    if (typeof skills === 'string') return sanitizeText(skills, MAX_SKILLS_LENGTH);
    return '';
}

function parseExperience(value) {
    if (value === undefined || value === null || value === '') return undefined;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return null;
    if (parsed < 0 || parsed > 50) return null;
    return parsed;
}

function buildRecommendationReason(skill, industry, specialization) {
    if (skill.category === industry) return `Strong fit for the ${industry} market.`;
    return `Relevant for ${specialization}.`;
}

/**
 * Estimate career timeline based on experience
 */
function estimateCareerTimeline(experience, demandLevel) {
    const exp = Number(experience) || 0;
    const demand = demandLevel || 'Medium';

    let timeToPromotion;
    if (exp < 2) timeToPromotion = '2–3 years';
    else if (exp < 5) timeToPromotion = '1–2 years';
    else if (exp < 10) timeToPromotion = '6–18 months';
    else timeToPromotion = '3–12 months';

    const salaryGrowthRate = demand === 'High' ? '12–18%' : demand === 'Medium' ? '6–10%' : '3–5%';

    return { timeToPromotion, salaryGrowthRate, experienceLevel: exp < 2 ? 'Junior' : exp < 5 ? 'Mid-Level' : exp < 10 ? 'Senior' : 'Principal/Staff' };
}

/**
 * POST /api/analyze
 */
const analyzeProfile = async (req, res) => {
    try {
        const industry = sanitizeText(req.body?.industry);
        const specialization = sanitizeText(req.body?.specialization);
        const userSkillsRaw = normalizeSkillsInput(req.body?.skills);
        const bio = sanitizeText(req.body?.bio, MAX_BIO_LENGTH);
        const experience = parseExperience(req.body?.experience);

        if (!industry || !specialization || !userSkillsRaw || experience === null) {
            const details = {};
            if (!industry) details.industry = 'Industry is required.';
            if (!specialization) details.specialization = 'Specialization is required.';
            if (!userSkillsRaw) details.skills = 'At least one skill is required.';
            if (experience === null) details.experience = 'Experience must be a number between 0 and 50.';
            return res.status(400).json({ error: 'Invalid request payload', details });
        }

        console.log(`[Analyze] Request: Industry="${industry}", Spec="${specialization}"`);

        const userSkillsList = skillsEngine.matchSkills(userSkillsRaw);
        console.log(`[Analyze] Matched Skills: ${userSkillsList.length}`);

        const marketData = await dataService.getMarketData(industry, specialization);

        const recommendedSkills = skillsEngine.recommendSkills(industry, specialization, userSkillsList);
        const topSkills = skillsEngine.getTopSkills(industry, marketData.topSkills);
        const careerTimeline = estimateCareerTimeline(experience, marketData.demandLevel);

        const response = {
            input: { industry, specialization, experience, bio },
            outlook: marketData.outlook || 'Neutral',
            growth: marketData.growth || '2%',
            demandLevel: marketData.demandLevel || 'Medium',
            avgSalary: marketData.avgSalary,
            jobOpenings: marketData.jobOpenings,
            topSkills,
            trends: marketData.trends || [],
            salaryData: marketData.salaryData || [],
            certifications: marketData.certifications || [],
            learningPath: marketData.learningPath || {},
            companiesHiring: marketData.companiesHiring || [],
            careerTimeline,
            matchedSkills: userSkillsList.map(skill => ({
                id: skill.id,
                name: skill.name,
                category: skill.category,
                tags: skill.tags || [],
                source: skill.source || 'dataset'
            })),
            recommendedSkills: recommendedSkills.map(s => ({
                id: s.id,
                name: s.name,
                category: s.category,
                tags: s.tags || [],
                source: s.source || 'dataset',
                score: s.score,
                reason: buildRecommendationReason(s, industry, specialization)
            })),
            meta: marketData.meta
        };

        db.saveAnalysis(response).catch(err => console.error('[Analyze] DB Save Error:', err));

        res.json(response);
    } catch (error) {
        console.error('[Analyze] Error:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
};

module.exports = { analyzeProfile };
