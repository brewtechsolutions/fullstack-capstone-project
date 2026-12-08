import { MongoClient } from 'mongodb';
import { gifts } from './gifts.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'gift_shop';

async function seed() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`[seed] connected to ${MONGO_URI}`);

    const db = client.db(DB_NAME);
    const collection = db.collection('gifts');

    await collection.deleteMany({});
    console.log('[seed] cleared existing gifts collection');

    const result = await collection.insertMany(gifts);
    console.log(`[seed] inserted ${result.insertedCount} documents into gifts collection`);

    const count = await collection.countDocuments();
    console.log(`[seed] gifts count in database: ${count}`);

    const categories = await collection.distinct('category');
    console.log(`[seed] distinct categories (${categories.length}): ${categories.sort().join(', ')}`);

    console.log('[seed] seeding completed successfully');
  } catch (error) {
    console.error('[seed] seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('[seed] mongo connection closed');
  }
}

seed();
