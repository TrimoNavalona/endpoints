import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

const pool = connectionString
    ? new Pool({
          connectionString,

          ssl:
              process.env.NODE_ENV === 'production'
                  ? { rejectUnauthorized: false }
                  : false,
      })
    : new Pool({
          user: process.env.DB_USER ?? 'postgres',
          host: process.env.DB_HOST ?? 'localhost',
          database: process.env.DB_NAME ?? 'hei_web2',
          password: process.env.DB_PASSWORD ?? 'mot_de_passe',
          port: Number(process.env.DB_PORT) || 5432,
      });

export default pool;
