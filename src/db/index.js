import { createPool } from 'mysql2/promise';   // lets us use async/await

const pool = createPool({            // a set of reusable connections
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: true,
  dateStrings: true,           
});

export default pool;