import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDB, isDbConnected } from './config/db.js';
import { adminRouter, UPLOADS_DIR } from './routes/admin.js';
import { contactRouter } from './routes/contact.js';
import { portfolioRouter } from './routes/portfolio.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: false,
  })
);
app.use(
  cors({
    origin: [CLIENT_URL, 'http://127.0.0.1:5173', `http://localhost:${PORT}`],
    credentials: true,
  })
);
// Allow up to 8MB JSON payloads for validated base64 image uploads via /api/admin/upload
app.use(express.json({ limit: '8mb' }));

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    dbConnected: isDbConnected(),
    timestamp: new Date().toISOString(),
  });
});

// Serve uploaded media cleanly
app.use('/uploads', express.static(UPLOADS_DIR));

// Handle /favicon.ico gracefully without 404/403 noise
app.get('/favicon.ico', (_req, res) => {
  res.redirect(302, '/favicon.svg');
});

// API Routes
app.use('/api', portfolioRouter);
app.use('/api', contactRouter);
app.use('/api', adminRouter);

// Serve built client in production
const clientDist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    res.status(404).json({ error: 'API route not found' });
    return;
  }
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) next();
  });
});

async function start(): Promise<void> {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[SERVER] Listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[SERVER] Fatal startup error:', err);
  process.exit(1);
});
