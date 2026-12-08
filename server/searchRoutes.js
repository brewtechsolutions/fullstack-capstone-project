import express from 'express';
import { connectToDatabase } from './db.js';

const router = express.Router();

/**
 * GET /api/search?category=<category>
 * Filters the catalogue by category. The comparison is case insensitive so
 * that "Hands" and "hands" return the same documents.
 */
router.get('/api/search', async (req, res) => {
  try {
    const { category } = req.query;

    const db = await connectToDatabase();
    const collection = db.collection('gifts');

    if (!category) {
      const all = await collection.find({}).sort({ id: 1 }).toArray();
      return res.status(200).json(all);
    }

    const results = await collection
      .find({ category: { $regex: new RegExp(`^${escapeRegExp(category)}$`, 'i') } })
      .sort({ id: 1 })
      .toArray();

    res.status(200).json(results);
  } catch (error) {
    console.error('[search] GET /api/search failed:', error.message);
    res.status(500).json({ error: 'Failed to search gifts', detail: error.message });
  }
});

/**
 * GET /api/search/keyword?q=<term>
 * Free text search across the name, category and description of every gift.
 */
router.get('/api/search/keyword', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'A "q" query parameter is required' });
    }

    const db = await connectToDatabase();
    const pattern = new RegExp(escapeRegExp(q), 'i');
    const results = await db
      .collection('gifts')
      .find({ $or: [{ name: pattern }, { category: pattern }, { description: pattern }] })
      .sort({ id: 1 })
      .toArray();

    res.status(200).json(results);
  } catch (error) {
    console.error('[search] GET /api/search/keyword failed:', error.message);
    res.status(500).json({ error: 'Failed to search gifts', detail: error.message });
  }
});

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default router;
