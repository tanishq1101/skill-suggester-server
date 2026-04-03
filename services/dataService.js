const mockData = require('../data/mockData');

// API Configurations (for future real API integration)
const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;

const dataService = {
    /**
     * Fetch market data for a given industry and specialization
     * Falls back to mock data if real APIs are not configured
     */
    getMarketData: async (industry, specialization) => {
        console.log(`[DataService] Fetching data for: ${industry} - ${specialization}`);

        // Try real API first (placeholder for future integration)
        try {
            if (ADZUNA_APP_ID && ADZUNA_APP_KEY) {
                console.log('[DataService] APIs configured but using mock data for now.');
            }
        } catch (error) {
            console.error('[DataService] API Fetch Failed:', error.message);
        }

        // ─── Fallback to Mock Data ───────────────────────
        let indData = mockData[industry];
        if (!indData) {
            console.warn(`[DataService] Industry '${industry}' not found. Using default.`);
            indData = mockData['default'];
        }

        // Build salary histogram data
        const salaryData = Object.entries(indData.roles)
            .map(([role, stats]) => ({
                role: role,
                min: Math.round(stats.mean * 0.8),
                median: stats.median,
                max: stats.max
            }))
            .slice(0, 6);

        return {
            outlook: indData.outlook,
            growth: `${indData.growth}%`,
            demandLevel: indData.demandLevel,
            topSkills: indData.skills || [],
            salaryData: salaryData,
            trends: indData.defaultTrends.map(t => t.title),
            meta: {
                source: 'Global Job Market Index (Simulated)',
                lastUpdated: '2026-01-05'
            }
        };
    }
};

module.exports = dataService;
