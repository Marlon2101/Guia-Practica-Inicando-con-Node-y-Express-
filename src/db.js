

import pgk from 'pg';

import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pgk;


export const pool = new Pool({
    // Usuario de PostgreSQL definido en .env (ej: postgres)
    user: process.env.DB_USER,
    
    // Host donde está corriendo PostgreSQL (ej: localhost o 127.0.0.1)
    host: process.env.DB_HOST,
    
    // Contraseña del usuario de PostgreSQL
    password: process.env.DB_PASSWORD,
    
    // Nombre de la base de datos a la que nos conectamos (ej: nodecrud)
    database: process.env.DB_NAME,
    
    // Puerto de PostgreSQL (por defecto es 5432)
    port: process.env.DB_PORT
});

// Opcional: Verificar la conexión al iniciar
pool.connect((err, client, release) => {
    if (err) {
        console.error('Error al conectar con PostgreSQL:', err.stack);
    } else {
        console.log('✅ Conectado exitosamente a PostgreSQL');
        release();
    }
});