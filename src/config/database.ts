import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
console.log("database", databaseUrl);
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not defined in environment variables");
}

const pool = new Pool({
  connectionString: databaseUrl, 
  ssl: {
    rejectUnauthorized: false, // Neon requires SSL  
  },
});

// Connect and ensure table exists
pool.connect().then(async (client) => {
  console.log("PostgreSQL (Neon) Connected Successfully ");

  // Create table if it doesn't exist
  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL
    );

    
    
  `);

  console.log("Users table is ready");
  client.release();
}).catch((err) => {
  console.error("Error connecting to DB:", err);
});

export default pool;
