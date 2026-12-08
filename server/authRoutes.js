import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from './db.js';

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'fullstack-capstone-dev-secret';
const TOKEN_TTL = '2h';

/**
 * POST /api/auth/register
 * Creates a new user account and returns a signed JWT.
 */
router.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    const db = await connectToDatabase();
    const collection = db.collection('users');

    const existing = await collection.findOne({ username });
    if (existing) {
      return res.status(409).json({ error: `User "${username}" already exists` });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      username,
      password: hashedPassword,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(user);

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: TOKEN_TTL });

    res.status(201).json({
      message: 'User registered successfully',
      user: { username: user.username, _id: result.insertedId },
      token,
    });
  } catch (error) {
    console.error('[auth] POST /api/auth/register failed:', error.message);
    res.status(500).json({ error: 'Registration failed', detail: error.message });
  }
});

/**
 * POST /api/auth/login
 * Finds the current user with collection.findOne(...) and returns a signed JWT.
 */
router.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    const db = await connectToDatabase();
    const collection = db.collection('users');

    const user = await collection.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: TOKEN_TTL });

    res.status(200).json({
      message: 'Login successful',
      user: { username: user.username },
      token,
    });
  } catch (error) {
    console.error('[auth] POST /api/auth/login failed:', error.message);
    res.status(500).json({ error: 'Login failed', detail: error.message });
  }
});

export default router;
