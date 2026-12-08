import express from 'express';
import { connectToDatabase } from './db.js';

const router = express.Router();

/**
 * GET /api/gifts
 * Returns every gift in the catalogue.
 */
router.get('/api/gifts', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const gifts = await db.collection('gifts').find({}).sort({ id: 1 }).toArray();

    res.status(200).json(gifts);
  } catch (error) {
    console.error('[gifts] GET /api/gifts failed:', error.message);
    res.status(500).json({ error: 'Failed to retrieve gifts', detail: error.message });
  }
});

/**
 * GET /api/gifts/:id
 * Returns a single gift, looked up by its numeric catalogue id
 * (falling back to the MongoDB _id when a 24 character hex id is supplied).
 */
router.get('/api/gifts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectToDatabase();
    const collection = db.collection('gifts');

    const query = /^[0-9]+$/.test(id) ? { id: Number(id) } : { _id: id };
    const gift = await collection.findOne(query);

    if (!gift) {
      return res.status(404).json({ error: `Gift ${id} was not found` });
    }

    res.status(200).json(gift);
  } catch (error) {
    console.error(`[gifts] GET /api/gifts/${req.params.id} failed:`, error.message);
    res.status(500).json({ error: 'Failed to retrieve gift', detail: error.message });
  }
});

export default router;
