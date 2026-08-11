import { Pool } from 'pg';

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'hei_web2',
    password: 'mot_de_passe',
    port: 5432,
});

export default pool;