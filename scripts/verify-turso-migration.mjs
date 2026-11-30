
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

async function verifyMigration() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url || !authToken) {
    throw new Error('Turso credentials are missing.');
  }

  const local = createClient({
    url: 'file:./prisma/dev.db',
  });

  const remote = createClient({ url, authToken });

  try {
    console.log('\n=== MIGRATION VERIFICATION ===\n');

    let allPassed = true;

    for (const table of TABLES) {
      const localRows = await local.execute(
        `SELECT id FROM "${table}" ORDER BY id`
      );

      const remoteRows = await remote.execute(
        `SELECT id FROM "${table}" ORDER BY id`
      );

      const localIds = localRows.rows.map(row => row.id);
      const remoteIds = remoteRows.rows.map(row => row.id);

      const idsMatch =
        JSON.stringify(localIds) === JSON.stringify(remoteIds);

      const countMatch = localIds.length === remoteIds.length;
      const passed = idsMatch && countMatch;

      if (!passed) allPassed = false;

      console.log(
        `${passed ? 'PASS' : 'FAIL'} ${table}: ` +
        `Local ${localIds.length} | Turso ${remoteIds.length}`
      );
    }

    // Check foreign-key integrity in Turso.
    const foreignKeys = await remote.execute(
      'PRAGMA foreign_key_check'
    );

    console.log('\n=== FOREIGN KEY CHECK ===');

    if (foreignKeys.rows.length === 0) {
      console.log('PASS: No foreign-key violations found.');
    } else {
      allPassed = false;
      console.log('FAIL: Foreign-key violations found.');
      console.log(foreignKeys.rows);
    }

    console.log('\n=== FINAL RESULT ===');

    if (allPassed) {
      console.log('SUCCESS: All checks passed!');
    } else {
      console.log('WARNING: Some checks failed.');
      process.exitCode = 1;
    }

  } finally {
    local.close();
    remote.close();
  }
}

verifyMigration().catch(error => {
  console.error('Verification failed:', error.message);
  process.exitCode = 1;
});
