import { Router } from 'express';
import { pool } from '../config/db.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT achievement_id AS id, title, event, year FROM achievements ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, event, year } = req.body;

    if (!title?.trim() || !event?.trim() || !String(year || '').trim()) {
      return res.status(400).json({ message: 'title, event, and year are required' });
    }

    const result = await pool.query(
      'INSERT INTO achievements (title, event, year) VALUES ($1, $2, $3) RETURNING achievement_id AS id, title, event, year',
      [title.trim(), event.trim(), String(year).trim()]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, event, year } = req.body;

    if (!title?.trim() || !event?.trim() || !String(year || '').trim()) {
      return res.status(400).json({ message: 'title, event, and year are required' });
    }

    const result = await pool.query(
      `UPDATE achievements
       SET title = $1, event = $2, year = $3
       WHERE achievement_id = $4
       RETURNING achievement_id AS id, title, event, year`,
      [title.trim(), event.trim(), String(year).trim(), id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM achievements WHERE achievement_id = $1', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;