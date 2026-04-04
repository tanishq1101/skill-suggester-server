const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '..', 'data', 'local_storage.json');
const MAX_HISTORY = 50;

// Ensure DB file exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

function safeReadHistory() {
    const fileContent = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(fileContent);
    return Array.isArray(parsed) ? parsed : [];
}

const db = {
    /**
     * Save an analysis result to local JSON storage
     */
    saveAnalysis: async (data) => {
        try {
            const history = safeReadHistory();
            const entry = {
                ...data,
                timestamp: new Date().toISOString()
            };

            history.push(entry);

            // Limit history to last 50 entries
            if (history.length > MAX_HISTORY) {
                history.splice(0, history.length - MAX_HISTORY);
            }

            fs.writeFileSync(DB_FILE, JSON.stringify(history, null, 2));
            console.log('[DB] Analysis saved locally.');
        } catch (err) {
            console.error('[DB] Save failed:', err);
        }
    },

    /**
     * Retrieve all saved analyses
     */
    getHistory: () => {
        try {
            return safeReadHistory();
        } catch (err) {
            console.error('[DB] Read failed:', err);
            return [];
        }
    },

    /**
     * Clear all history
     */
    clearHistory: () => {
        try {
            fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
            console.log('[DB] History cleared.');
        } catch (err) {
            console.error('[DB] Clear failed:', err);
            throw err;
        }
    }
};

module.exports = db;
