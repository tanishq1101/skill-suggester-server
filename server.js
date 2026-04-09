const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '';
const allowedOrigins = CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const corsOptions = allowedOrigins.length
    ? {
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
                return;
            }
            callback(new Error('Not allowed by CORS'));
        }
    }
    : {};

// ─── Middleware ───────────────────────────────────────────
app.use(cors(corsOptions));
app.use(express.json());

// ─── API Routes ──────────────────────────────────────────
app.use('/api', routes);
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'skill-suggester-backend',
        timestamp: new Date().toISOString()
    });
});

// ─── Serve React Production Build ────────────────────────
const buildCandidates = [
    path.join(__dirname, '..', 'frontend', 'dist'),
    path.join(__dirname, '..', 'frontend', 'build')
];
const buildPath = buildCandidates.find((candidate) => fs.existsSync(candidate));

if (buildPath) {
    app.use(express.static(buildPath));

    app.get('/{*path}', (req, res, next) => {
        if (/^\/api(?:\/|$)/.test(req.path)) {
            return next();
        }

        res.sendFile(path.join(buildPath, 'index.html'));
    });
}

app.use((err, req, res, next) => {
    if (err && err.message === 'Not allowed by CORS') {
        return res.status(403).json({ error: 'CORS origin not allowed' });
    }
    return next(err);
});

// ─── Start Server ────────────────────────────────────────
const server = app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Skill Suggester API running at http://${HOST}:${PORT}`);
    if (buildPath) {
        console.log(`📂 Serving frontend bundle from ${buildPath}\n`);
    } else {
        console.log('📂 Frontend bundle not found. Serving API only.\n');
    }
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ Port ${PORT} is already in use. Stop the running process or use another PORT.`);
    } else if (err.code === 'EACCES' || err.code === 'EPERM') {
        console.error(`\n❌ Permission denied while binding to ${HOST}:${PORT}. Try a different host/port.`);
    } else {
        console.error('\n❌ Server failed to start:', err.message);
    }
    process.exit(1);
});
