const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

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
const server = app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Skill Suggester API running at http://${HOST}:${PORT}`);
    console.log(`📂 Serving frontend bundle from ${buildPath}\n`);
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
