import { MongoClient } from 'mongodb';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'gift_shop';

const client = new MongoClient(MONGO_URI);

let database = null;

/**
 * Opens (once) and returns the MongoDB database handle.
 * Every route module calls this before touching a collection.
 */
export async function connectToDatabase() {
  if (database) {
    return database;
  }

  await client.connect();
  database = client.db(DB_NAME);

  console.log(`[db] connected to MongoDB database "${DB_NAME}"`);
  return database;
}

/**
 * Returns the already-connected database handle.
 */
export function getDb() {
  if (!database) {
    throw new Error('Database is not connected yet. Call connectToDatabase() first.');
  }
  return database;
}

export async function closeDatabase() {
  if (database) {
    await client.close();
    database = null;
    console.log('[db] connection closed');
  }
}

export { client, MONGO_URI, DB_NAME };
export default client;
