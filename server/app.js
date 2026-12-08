import express from 'express';
import cors from 'cors';
import giftRoutes from './giftRoutes.js';
import searchRoutes from './searchRoutes.js';
import authRoutes from './authRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Mount the gift catalogue routes: GET /api/gifts and GET /api/gifts/:id
app.use(giftRoutes);

// Mount the search route: GET /api/search?category=...
app.use(searchRoutes);

// Mount the authentication routes: POST /api/auth/register and POST /api/auth/login
app.use(authRoutes);

app.get('/api', (req, res) => {
  res.status(200).json({
    service: 'fullstack-capstone-server',
    endpoints: [
      'GET /api/gifts',
      'GET /api/gifts/:id',
      'GET /api/search?category=',
      'GET /api/search/keyword?q=',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET /api/health',
    ],
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'fullstack-capstone-server' });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`[server] listening on http://${HOST}:${PORT}`);
});

export default app;
