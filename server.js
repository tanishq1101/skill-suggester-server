const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── API Routes ──────────────────────────────────────────
app.use('/api', routes);

// ─── Serve React Production Build ────────────────────────
const buildPath = fs.existsSync(path.join(__dirname, '..', 'frontend', 'dist'))
    ? path.join(__dirname, '..', 'frontend', 'dist')
    : path.join(__dirname, '..', 'frontend', 'build');
app.use(express.static(buildPath));

app.get('/{*path}', (req, res, next) => {
    if (/^\/api(?:\/|$)/.test(req.path)) {
        return next();
    }

    res.sendFile(path.join(buildPath, 'index.html'));
});

// ─── Start Server ────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 Skill Suggester API running at http://localhost:${PORT}`);
    console.log(`📂 Serving frontend bundle from ${buildPath}\n`);
});
