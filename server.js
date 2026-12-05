'use strict';

const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const leadHandler = require('./api/lead');

const DEPLOY_DIR = path.join(__dirname, 'deploy');
const NOT_FOUND_PAGE = path.join(DEPLOY_DIR, '404.html');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function createApp() {
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.all('/api/lead', (req, res) => {
    Promise.resolve(leadHandler(req, res)).catch((err) => {
      console.error('[api/lead] unhandled error:', err);
      if (!res.headersSent) {
        res.status(500).json({ ok: false, error: 'Internal server error.' });
      }
    });
  });

  app.use(
    express.static(DEPLOY_DIR, {
      extensions: ['html'],
      index: ['index.html'],
      setHeaders(res, filePath) {
        const rel = path.relative(DEPLOY_DIR, filePath).replace(/\\/g, '/');
        if (filePath.endsWith('.webmanifest')) {
          res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
        } else if (filePath.endsWith('.mjs')) {
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
        }

        if (rel === 'index.html') {
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        } else if (
          /^assets\/(.*-[0-9a-f]{8}\..*|three-.*\.module\.min\.js|lenis-.*\.mjs)$/.test(rel)
        ) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (rel.startsWith('assets/')) {
          res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=2592000');
        }
      },
    })
  );

  app.use((req, res) => {
    res.status(404);
    if (fs.existsSync(NOT_FOUND_PAGE)) {
      res.sendFile(NOT_FOUND_PAGE);
    } else {
      res.type('text/plain').send('Not Found');
    }
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`STRIDE server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = { createApp };
