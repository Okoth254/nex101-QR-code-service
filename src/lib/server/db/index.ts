import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';
import { env } from '$env/dynamic/private';

let cachedDb: ReturnType<typeof drizzle> | null = null;

export function getDb() {
	if (cachedDb) return cachedDb;
	const databaseUrl = env.DATABASE_URL;
	if (!databaseUrl) {
		throw new Error('DATABASE_URL is not set. Set DATABASE_URL in Render environment variables.');
	}
	const client = createClient({ url: databaseUrl });
	cachedDb = drizzle(client, { schema });
	return cachedDb;
}
