import { neon } from '@neondatabase/serverless';
import 'dotenv/config';
const sql = neon(process.env.DATABASE_URL);
(async () => {
  try {
    const rows = await sql`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'links' ORDER BY ordinal_position`;
    console.log(JSON.stringify(rows, null, 2));
  } catch (error) {
    console.error(error);
  }
})();