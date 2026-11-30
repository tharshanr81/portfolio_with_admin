
import { createClient } from '@libsql/client';

const TABLES = [
  'AdminUser',
  'Certificate',
  'ContactMessage',
  'Education',
  'Experience',
  'GlobalSetting',
  'Profile',
  'Project',
  'SkillCategory',
  'Skill',
];

async function migrateData() {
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
    // Safety check: all destination tables must be empty.
    for (const table of TABLES) {
      const result = await remote.execute(
        `SELECT COUNT(*) AS total FROM "${table}"`
      );

      if (Number(result.rows[0].total) !== 0) {
        throw new Error(
          `Table ${table} is not empty. Migration stopped.`
        );
      }
    }

    await remote.execute('PRAGMA foreign_keys = ON');

    console.log('\n=== COPYING RECORDS ===\n');

    let totalRecords = 0;

    for (const table of TABLES) {
      const source = await local.execute(
        `SELECT * FROM "${table}"`
      );

      const columns = source.columns;

      if (source.rows.length === 0) {
        console.log(`${table}: 0 records`);
        continue;
      }

      const columnNames = columns
        .map(name => `"${name}"`)
        .join(', ');

      const placeholders = columns
        .map(() => '?')
        .join(', ');

      const insertSQL = `
        INSERT INTO "${table}" (${columnNames})
        VALUES (${placeholders})
      `;

      const tx = await remote.transaction('write');

      try {
        for (const row of source.rows) {
          const values = columns.map(
            column => row[column]
          );

          await tx.execute({
            sql: insertSQL,
            args: values,
          });
        }

        await tx.commit();
      } catch (error) {
        await tx.rollback();
        throw error;
      }

      const count = source.rows.length;
      totalRecords += count;

      console.log(`${table}: ${count} records copied`);
    }

    console.log('\n=== MIGRATION COMPLETED ===');
    console.log(`Total records copied: ${totalRecords}`);

  } finally {
    local.close();
    remote.close();
  }
}

migrateData().catch(error => {
  console.error('\nData migration failed:', error.message);
  process.exitCode = 1;
});
