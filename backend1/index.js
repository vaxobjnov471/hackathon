const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const apiRoutes = require('./Routes/apiRoutes');

const app = express();

// CORS configured for seamless multipart/form-data and JSON requests
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin === '*' ? true : corsOrigin.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Core API routes
app.use('/api', apiRoutes);

// Serve built frontend when running as a unified fullstack app
const frontendDistDir = path.resolve(__dirname, '../frond-end/dist');
const frontendIndexHtml = path.join(frontendDistDir, 'index.html');
const hasFrontendBuild = fs.existsSync(frontendIndexHtml);

if (hasFrontendBuild) {
  app.use(express.static(frontendDistDir));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(frontendIndexHtml);
    }
    return next();
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      service: 'AI Test Generator & Smart Tutor API',
      status: 'ok',
      endpoints: [
        'GET /api/health',
        'POST /api/generate-test',
        'POST /api/hint-or-explain',
      ],
    });
  });
}

// 404 handler for unmatched API routes
app.use((req, res) => {
  res.status(404).json({
    error: `So‘ralgan manzil topilmadi: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Serverda ichki xatolik yuz berdi.',
  });
});

const PORT = process.env.PORT || 3003;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    if (hasFrontendBuild) {
      console.log(`Fullstack UI + API ready at http://localhost:${PORT}`);
    }
  });
}

module.exports = app;
