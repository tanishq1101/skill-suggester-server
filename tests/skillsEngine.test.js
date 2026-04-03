const test = require('node:test');
const assert = require('node:assert/strict');

const skillsEngine = require('../services/skillsEngine');

test('matchSkills returns unique IDs for unmatched custom skills', () => {
    const result = skillsEngine.matchSkills('zzzzskillalpha, zzzzskillbeta');

    assert.equal(result.length, 2);
    assert.equal(result[0].source, 'custom');
    assert.equal(result[1].source, 'custom');
    assert.notEqual(result[0].id, result[1].id);
    assert.ok(result[0].id.startsWith('custom:'));
    assert.ok(result[1].id.startsWith('custom:'));
});

test('matchSkills resolves common aliases like js and py', () => {
    const result = skillsEngine.matchSkills('js, py');
    const names = new Set(result.map(skill => skill.name));

    assert.ok(names.has('JavaScript'));
    assert.ok(names.has('Python'));
});

test('recommendSkills excludes user-owned skills and returns normalized objects', () => {
    const userSkills = [
        {
            id: 'tech_002',
            name: 'JavaScript',
            category: 'Technology',
            tags: ['frontend'],
            source: 'dataset'
        }
    ];

    const recommendations = skillsEngine.recommendSkills(
        'Technology',
        'Full-Stack Developer',
        userSkills
    );

    assert.ok(!recommendations.some(skill => skill.id === 'tech_002'));
    assert.ok(recommendations.every(skill => typeof skill.id === 'string'));
    assert.ok(recommendations.every(skill => typeof skill.name === 'string'));
    assert.ok(recommendations.every(skill => Array.isArray(skill.tags)));
});

test('searchSkills returns dataset suggestions only', () => {
    const suggestions = skillsEngine.searchSkills('front end', 5);

    assert.ok(Array.isArray(suggestions));
    assert.ok(suggestions.length > 0);
    assert.ok(suggestions.every(skill => skill.source === 'dataset'));
});
