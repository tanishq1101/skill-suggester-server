const fs = require('fs');
const path = require('path');

// ─── Lightweight Tokenizer ──────────────────────────────
class SimpleWordTokenizer {
    tokenize(text) {
        if (!text) return [];
        return String(text).toLowerCase().match(/[a-z0-9]+/g) || [];
    }
}

const tokenizer = new SimpleWordTokenizer();

const MATCH_THRESHOLD = 0.3;
const SEARCH_THRESHOLD = 0.2;
const MAX_CUSTOM_SKILL_NAME_LENGTH = 80;

const PHRASE_SYNONYMS = [
    [/\bjava\s*script\b/g, 'javascript'],
    [/\bnode[\s.-]?js\b/g, 'nodejs'],
    [/\bfront[\s-]?end\b/g, 'frontend'],
    [/\bback[\s-]?end\b/g, 'backend'],
    [/\bfull[\s-]?stack\b/g, 'fullstack'],
    [/\bmachine\s*learning\b/g, 'machinelearning'],
    [/\bartificial\s*intelligence\b/g, 'ai'],
    [/\bui\s*\/\s*ux\b/g, 'uiux'],
    [/\bui[\s-]?ux\b/g, 'uiux']
];

// Common aliases/abbreviations that users type in real forms.
const SKILL_SYNONYMS = {
    js: 'javascript',
    node: 'nodejs',
    'node.js': 'nodejs',
    ts: 'typescript',
    py: 'python',
    ml: 'machinelearning',
    frontenddev: 'frontend',
    devops: 'devops',
    k8s: 'kubernetes',
    'golang': 'go',
    ai: 'ai'
};

const ROLE_STOPWORDS = new Set([
    'developer',
    'engineer',
    'analyst',
    'specialist',
    'consultant',
    'manager',
    'lead',
    'senior',
    'junior',
    'intern'
]);

function sanitizeText(value, maxLength = 200) {
    if (typeof value !== 'string') return '';
    return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function normalizeText(value) {
    let cleaned = sanitizeText(value, 240)
        .toLowerCase()
        .replace(/[^a-z0-9\s.+/#-]/g, ' ');

    PHRASE_SYNONYMS.forEach(([pattern, replacement]) => {
        cleaned = cleaned.replace(pattern, replacement);
    });

    if (!cleaned) return '';

    const normalizedTokens = tokenizer
        .tokenize(cleaned)
        .map(token => SKILL_SYNONYMS[token] || token)
        .filter(token => !ROLE_STOPWORDS.has(token));
    return normalizedTokens.join(' ').trim();
}

function toTokenSet(value) {
    return new Set(tokenizer.tokenize(normalizeText(value)));
}

function tokenOverlapScore(a, b) {
    if (!a.size || !b.size) return 0;

    let overlap = 0;
    for (const token of a) {
        if (b.has(token)) overlap += 1;
    }

    return overlap / Math.max(a.size, b.size);
}

// ─── Jaccard Similarity ─────────────────────────────────
function getSimilarity(s1, s2) {
    const t1 = toTokenSet(s1);
    const t2 = toTokenSet(s2);

    if (!t1.size || !t2.size) return 0;

    let intersectionSize = 0;
    for (const token of t1) {
        if (t2.has(token)) intersectionSize += 1;
    }

    const unionSize = new Set([...t1, ...t2]).size;
    return intersectionSize / unionSize;
}

function hashText(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
        hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    return hash.toString(36);
}

function normalizeSkill(skill, source = 'dataset') {
    return {
        id: String(skill.id || ''),
        name: sanitizeText(skill.name, MAX_CUSTOM_SKILL_NAME_LENGTH),
        category: sanitizeText(skill.category || 'Uncategorized', 80),
        tags: Array.isArray(skill.tags)
            ? skill.tags
                .map(tag => sanitizeText(tag, 60))
                .filter(Boolean)
            : [],
        source
    };
}

function parseRawSkills(userSkillsRaw) {
    if (Array.isArray(userSkillsRaw)) {
        return userSkillsRaw
            .map(skill => sanitizeText(String(skill), MAX_CUSTOM_SKILL_NAME_LENGTH))
            .filter(Boolean);
    }

    if (typeof userSkillsRaw === 'string') {
        return userSkillsRaw
            .split(/[,\n]+/)
            .map(skill => sanitizeText(skill, MAX_CUSTOM_SKILL_NAME_LENGTH))
            .filter(Boolean);
    }

    return [];
}

// ─── Load Skills Dataset ────────────────────────────────
const datasetPath = path.join(__dirname, '..', 'data', 'skills_dataset.json');
let skillsDataset = [];

try {
    const data = fs.readFileSync(datasetPath, 'utf8');
    skillsDataset = JSON.parse(data);
    console.log(`[SkillsEngine] Loaded ${skillsDataset.length} skills.`);
} catch (err) {
    console.error('[SkillsEngine] Failed to load skills_dataset.json:', err.message);
}

const normalizedDataset = skillsDataset
    .map(skill => normalizeSkill(skill, 'dataset'))
    .filter(skill => skill.id && skill.name);

const datasetIndex = normalizedDataset.map(skill => {
    const normalizedName = normalizeText(skill.name);
    const normalizedTags = skill.tags.map(normalizeText).filter(Boolean);
    const tokenSet = new Set([
        ...toTokenSet(normalizedName),
        ...normalizedTags.flatMap(tag => [...toTokenSet(tag)])
    ]);

    return {
        skill,
        normalizedName,
        normalizedTags,
        tokenSet
    };
});

const categoryCounts = normalizedDataset.reduce((acc, skill) => {
    acc[skill.category] = (acc[skill.category] || 0) + 1;
    return acc;
}, {});

function getCategoryRarity(category) {
    const total = normalizedDataset.length || 1;
    const count = categoryCounts[category] || total;
    return 1 - count / total;
}

function scoreSkillMatch(rawSkill) {
    const normalizedRaw = normalizeText(rawSkill);
    const rawTokens = toTokenSet(normalizedRaw);

    if (!normalizedRaw) return [];

    return datasetIndex
        .map(entry => {
            const nameScore = getSimilarity(normalizedRaw, entry.normalizedName);
            const tagScore = entry.normalizedTags.reduce(
                (max, tag) => Math.max(max, getSimilarity(normalizedRaw, tag)),
                0
            );
            const tokenScore = tokenOverlapScore(rawTokens, entry.tokenSet);

            const exactBonus = normalizedRaw === entry.normalizedName ? 0.5 : 0;
            const prefixBonus =
                entry.normalizedName.startsWith(normalizedRaw) ||
                normalizedRaw.startsWith(entry.normalizedName)
                    ? 0.15
                    : 0;
            const containsBonus =
                normalizedRaw.length >= 2 &&
                (
                    entry.normalizedName.includes(normalizedRaw) ||
                    entry.normalizedTags.some(tag => tag.includes(normalizedRaw))
                )
                    ? 0.22
                    : 0;

            const totalScore =
                exactBonus +
                prefixBonus +
                containsBonus +
                nameScore * 0.5 +
                tagScore * 0.25 +
                tokenScore * 0.25;

            return {
                ...entry,
                score: totalScore
            };
        })
        .sort((a, b) => b.score - a.score);
}

function createCustomSkill(rawSkill) {
    const name = sanitizeText(rawSkill, MAX_CUSTOM_SKILL_NAME_LENGTH);
    const normalized = normalizeText(name);

    return normalizeSkill(
        {
            id: `custom:${hashText(normalized || name)}`,
            name,
            category: 'Uncategorized',
            tags: []
        },
        'custom'
    );
}

function normalizeUserSkillSet(userSkillsList) {
    const userSkillIds = new Set();
    const userSkillNames = new Set();

    (userSkillsList || []).forEach(skill => {
        if (!skill) return;

        if (typeof skill === 'string') {
            userSkillNames.add(normalizeText(skill));
            return;
        }

        if (skill.id) userSkillIds.add(String(skill.id));
        if (skill.name) userSkillNames.add(normalizeText(skill.name));
    });

    return { userSkillIds, userSkillNames };
}

// ─── Skills Engine ──────────────────────────────────────
const skillsEngine = {
    getSimilarity,

    /**
     * Match raw user skill strings to the skills dataset
     * Returns array of normalized skill objects
     */
    matchSkills: (userSkillsRaw, options = {}) => {
        const { allowCustomFallback = true } = options;

        const rawList = parseRawSkills(userSkillsRaw);
        if (!rawList.length) return [];

        const matchedSkills = [];
        const seenSkillIds = new Set();

        rawList.forEach(rawSkill => {
            const ranked = scoreSkillMatch(rawSkill);
            const bestMatch = ranked[0];

            if (bestMatch && bestMatch.score >= MATCH_THRESHOLD) {
                if (!seenSkillIds.has(bestMatch.skill.id)) {
                    matchedSkills.push(bestMatch.skill);
                    seenSkillIds.add(bestMatch.skill.id);
                }
                return;
            }

            if (allowCustomFallback) {
                const customSkill = createCustomSkill(rawSkill);
                if (!seenSkillIds.has(customSkill.id)) {
                    matchedSkills.push(customSkill);
                    seenSkillIds.add(customSkill.id);
                }
            }
        });

        return matchedSkills;
    },

    /**
     * Search/autocomplete helper.
     * Returns only dataset skills to keep suggestions clean.
     */
    searchSkills: (query, limit = 6) => {
        const normalizedQuery = sanitizeText(query, MAX_CUSTOM_SKILL_NAME_LENGTH);
        if (!normalizedQuery) return [];

        return scoreSkillMatch(normalizedQuery)
            .filter(entry => entry.score >= SEARCH_THRESHOLD)
            .slice(0, Math.min(Math.max(limit, 1), 20))
            .map(entry => ({
                ...entry.skill,
                score: Number(entry.score.toFixed(3))
            }));
    },

    /**
     * Recommend skills based on industry, specialization, and existing skills
     */
    recommendSkills: (industry, specialization, userSkillsList) => {
        const { userSkillIds, userSkillNames } = normalizeUserSkillSet(userSkillsList);

        const normalizedSpec = normalizeText(specialization || '');
        const specTokens = toTokenSet(normalizedSpec);

        return datasetIndex
            .filter(entry => {
                const skillId = String(entry.skill.id);
                const normalizedName = normalizeText(entry.skill.name);

                if (userSkillIds.has(skillId)) return false;
                if (userSkillNames.has(normalizedName)) return false;
                return true;
            })
            .map(entry => {
                const categoryScore =
                    entry.skill.category === industry
                        ? 1
                        : entry.skill.category === 'Technology'
                            ? 0.25
                            : entry.skill.category === 'Business'
                                ? 0.15
                                : 0;

                const specNameScore = getSimilarity(normalizedSpec, entry.normalizedName);
                const tagScore = entry.normalizedTags.reduce(
                    (max, tag) => Math.max(max, getSimilarity(normalizedSpec, tag)),
                    0
                );
                const tokenScore = tokenOverlapScore(specTokens, entry.tokenSet);
                const relevanceScore = Math.max(specNameScore, tagScore, tokenScore);
                const rarityScore = getCategoryRarity(entry.skill.category);

                const compositeScore =
                    categoryScore * 0.5 +
                    relevanceScore * 0.4 +
                    rarityScore * 0.1;

                return {
                    ...entry.skill,
                    score: Number(compositeScore.toFixed(4))
                };
            })
            .filter(skill => skill.score >= 0.22)
            .sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return a.name.localeCompare(b.name);
            })
            .slice(0, 8);
    },

    /**
     * Get top in-demand skills for an industry
     */
    getTopSkills: (industry, dataServiceTopSkills) => {
        if (dataServiceTopSkills && dataServiceTopSkills.length > 0) {
            return dataServiceTopSkills;
        }

        return normalizedDataset
            .filter(skill => skill.category === industry)
            .slice(0, 6)
            .map(skill => skill.name);
    },

    /**
     * Get all unique categories with skill counts
     */
    getCategories: () => {
        const counts = {};
        normalizedDataset.forEach(skill => {
            counts[skill.category] = (counts[skill.category] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    },

    /**
     * Get trending skills for a given industry category
     */
    getTrendingSkills: (industry) => {
        const filtered = industry
            ? normalizedDataset.filter(s => s.category === industry)
            : normalizedDataset;

        return filtered.slice(0, 10).map(s => ({
            id: s.id,
            name: s.name,
            category: s.category,
            tags: s.tags
        }));
    },

    /**
     * Get all skills, optionally filtered by category
     */
    getAllSkills: (category) => {
        const filtered = category
            ? normalizedDataset.filter(s => s.category === category)
            : normalizedDataset;

        return filtered.map(s => ({
            id: s.id,
            name: s.name,
            category: s.category,
            tags: s.tags
        }));
    }
};

module.exports = skillsEngine;
