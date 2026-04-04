const mockData = require('../data/mockData');

const dataService = {
    /**
     * Fetch market data for a given industry and specialization
     */
    getMarketData: async (industry, specialization) => {
        console.log(`[DataService] Fetching data for: ${industry} - ${specialization}`);

        let indData = mockData[industry];
        if (!indData) {
            console.warn(`[DataService] Industry '${industry}' not found. Using default.`);
            indData = mockData['default'];
        }

        // Build salary histogram data
        const salaryData = Object.entries(indData.roles)
            .map(([role, stats]) => ({
                role,
                min: Math.round(stats.mean * 0.8),
                median: stats.median,
                max: stats.max
            }))
            .slice(0, 8);

        return {
            outlook: indData.outlook,
            growth: `${indData.growth}%`,
            demandLevel: indData.demandLevel,
            avgSalary: indData.avgSalary || null,
            jobOpenings: indData.jobOpenings || null,
            topSkills: indData.skills || [],
            salaryData,
            trends: indData.defaultTrends.map(t => ({
                title: t.title,
                summary: t.summary,
                hot: t.hot || false
            })),
            certifications: indData.certifications || [],
            learningPath: indData.learningPath || {},
            companiesHiring: indData.companiesHiring || [],
            meta: {
                source: 'Global Job Market Index (Simulated)',
                lastUpdated: '2026-04-01'
            }
        };
    }
};

module.exports = dataService;
