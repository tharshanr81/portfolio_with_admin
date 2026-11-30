
import { createClient } from '@libsql/client';

async function migrateSchema() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url || !authToken) {
    throw new Error('Turso credentials are missing.');
  }

  const local = createClient({
    url: 'file:./prisma/dev.db',
  });

  const remote = createClient({
    url,
    authToken,
  });

  try {
    // Safety check: destination must be empty.
    const existing = await remote.execute(`
      SELECT name
      FROM sqlite_master
      WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%';
    `);

    if (existing.rows.length > 0) {
      throw new Error(
        'Turso already contains tables. Migration stopped.'
      );
    }

    // Read all local table definitions.
    const tables = await local.execute(`
      SELECT name, sql
      FROM sqlite_master
      WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%'
        AND sql IS NOT NULL
      ORDER BY name;
    `);

    console.log('\n=== CREATING TABLES ===\n');

    for (const table of tables.rows) {
      await remote.execute(String(table.sql));
      console.log(`Created table: ${table.name}`);
    }

    // Read and recreate indexes.
    const indexes = await local.execute(`
      SELECT name, sql
      FROM sqlite_master
      WHERE type = 'index'
        AND sql IS NOT NULL
      ORDER BY name;
    `);

    console.log('\n=== CREATING INDEXES ===\n');

    for (const index of indexes.rows) {
      await remote.execute(String(index.sql));
      console.log(`Created index: ${index.name}`);
    }

    console.log('\nSchema migration completed!');
    console.log(`Tables created: ${tables.rows.length}`);
    console.log(`Indexes created: ${indexes.rows.length}`);

  } finally {
    local.close();
    remote.close();
  }
}

migrateSchema().catch(error => {
  console.error('\nMigration failed:', error.message);
  process.exitCode = 1;
});
