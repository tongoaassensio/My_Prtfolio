import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import achievementsRoutes from './routes/achievements.routes.js';
import projectsRoutes from './routes/projects.routes.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/achievements', achievementsRoutes);
app.use('/api/projects', projectsRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});