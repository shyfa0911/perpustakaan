import mysql from 'mysql2/promise';

const pool = await mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'shf1211',
    database: 'Project_Perpustakaan',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;