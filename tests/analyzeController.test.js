const test = require('node:test');
const assert = require('node:assert/strict');

const { analyzeProfile } = require('../controllers/analyzeController');
const dataService = require('../services/dataService');
const db = require('../config/db');

function createMockRes() {
    return {
        statusCode: 200,
        body: null,
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(payload) {
            this.body = payload;
            return this;
        }
    };
}

const originalGetMarketData = dataService.getMarketData;
const originalSaveAnalysis = db.saveAnalysis;

test.beforeEach(() => {
    dataService.getMarketData = async () => ({
        outlook: 'Positive',
        growth: '10%',
        demandLevel: 'High',
        topSkills: ['JavaScript', 'TypeScript'],
        trends: ['Edge AI in Applications'],
        salaryData: [],
        meta: {
            source: 'Unit Test Feed',
            lastUpdated: '2026-03-30'
        }
    });

    db.saveAnalysis = async () => {};
});

test.after(() => {
    dataService.getMarketData = originalGetMarketData;
    db.saveAnalysis = originalSaveAnalysis;
});

test('analyzeProfile validates required fields and rejects invalid experience', async () => {
    const req = {
        body: {
            industry: '',
            specialization: '',
            skills: '',
            experience: '200'
        }
    };
    const res = createMockRes();

    await analyzeProfile(req, res);

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.error, 'Invalid request payload');
    assert.ok(res.body.details.industry);
    assert.ok(res.body.details.specialization);
    assert.ok(res.body.details.skills);
    assert.ok(res.body.details.experience);
});

test('analyzeProfile returns normalized matched and recommended skills', async () => {
    const req = {
        body: {
            industry: ' Technology ',
            specialization: ' Full-Stack Developer ',
            skills: ['js', 'py'],
            experience: '3',
            bio: '   Interested in backend systems and APIs.   '
        }
    };
    const res = createMockRes();

    await analyzeProfile(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.input.industry, 'Technology');
    assert.equal(res.body.input.specialization, 'Full-Stack Developer');
    assert.equal(res.body.input.experience, 3);
    assert.equal(res.body.input.bio, 'Interested in backend systems and APIs.');

    assert.ok(Array.isArray(res.body.matchedSkills));
    assert.ok(res.body.matchedSkills.length > 0);
    assert.ok(res.body.matchedSkills.every(skill => typeof skill.id === 'string'));
    assert.ok(res.body.matchedSkills.every(skill => typeof skill.name === 'string'));

    assert.ok(Array.isArray(res.body.recommendedSkills));
    assert.ok(res.body.recommendedSkills.every(skill => typeof skill.reason === 'string'));
    assert.ok(res.body.recommendedSkills.every(skill => Array.isArray(skill.tags)));
});
