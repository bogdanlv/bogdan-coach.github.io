import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';

// Используем локальный файл. Для деплоя можно заменить на URL от Turso.
const client = createClient({
  url: 'file:local.db',
});

export const db = drizzle(client);