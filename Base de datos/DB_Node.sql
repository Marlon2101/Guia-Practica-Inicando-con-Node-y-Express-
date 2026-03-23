CREATE DATABASE nodecrud;

-- Esquema
CREATE SCHEMA doc;

--tabla usuarios
CREATE TABLE doc.usuarios(
    id_usuario TEXT DEFAULT gen_random_uuid()::TEXT PRIMARY KEY,
    nombre VARCHAR(200),
    documento VARCHAR(50),
    carnet VARCHAR(50),
    email VARCHAR(50),
    contrasenia VARCHAR(50),
    bloqueado CHAR(1),
    ultimo_login TIMESTAMP,
    activo CHAR(1),
    fecha_creacion TIMESTAMP DEFAULT now()
);

-- Insert
INSERT INTO doc.usuarios (nombre, documento, email, contrasenia) VALUES 
('Juan Pérez', '12345678', 'juan@email.com', '123456'),
('María García', '87654321', 'maria@email.com', '123456'),
('Carlos López', '11122233', 'carlos@email.com', '123456');

SELECT * FROM doc.usuarios;