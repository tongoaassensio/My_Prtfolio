import { Router } from 'express';
import { pool } from '../config/db.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const result = await pool.query('SELECT project_id AS id, name, stack FROM projects ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, stack } = req.body;

    if (!name?.trim() || !stack?.trim()) {
      return res.status(400).json({ message: 'name and stack are required' });
    }

    const result = await pool.query(
      'INSERT INTO projects (name, stack) VALUES ($1, $2) RETURNING project_id AS id, name, stack',
      [name.trim(), stack.trim()]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, stack } = req.body;

    if (!name?.trim() || !stack?.trim()) {
      return res.status(400).json({ message: 'name and stack are required' });
    }

    const result = await pool.query(
      `UPDATE projects
       SET name = $1, stack = $2
       WHERE project_id = $3
       RETURNING project_id AS id, name, stack`,
      [name.trim(), stack.trim(), id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM projects WHERE project_id = $1', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;