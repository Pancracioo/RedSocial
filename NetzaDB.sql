-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS netzaappdb;
USE netzaappdb;

-- =========================================
-- TABLA PRINCIPAL: USUARIOS
-- =========================================
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    contraseña VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================
-- PUBLICACIONES (POSTS)
-- =========================================
CREATE TABLE posts (
    id_publicacion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    descripcion VARCHAR(750),
    contenido MEDIUMBLOB,
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- =========================================
-- SEGUIDORES
-- =========================================
CREATE TABLE seguidores (
    id_seguidor INT NOT NULL,
    id_seguido INT NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_seguidor, id_seguido),
    FOREIGN KEY (id_seguidor) REFERENCES usuarios(id),
    FOREIGN KEY (id_seguido) REFERENCES usuarios(id)
);

-- =========================================
-- ME GUSTA
-- =========================================
CREATE TABLE me_gusta (
    id_like INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    id_publicacion INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id),
    FOREIGN KEY (id_publicacion) REFERENCES posts(id_publicacion),
    UNIQUE (id_usuario, id_publicacion)
);

-- =========================================
-- COMENTARIOS
-- =========================================
CREATE TABLE comentarios (
    id_comentario INT AUTO_INCREMENT PRIMARY KEY,
    id_publicacion INT NOT NULL,
    id_usuario INT NOT NULL,
    contenido VARCHAR(750) NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_publicacion) REFERENCES posts(id_publicacion),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- =========================================
-- NOTIFICACIONES
-- =========================================
CREATE TABLE notificaciones (
    id_notificacion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    tipo ENUM('like','comentario','seguimiento','mencion') NOT NULL,
    mensaje VARCHAR(255),
    referencia_id INT NOT NULL,
    leido BOOLEAN DEFAULT FALSE,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- =========================================
-- CONFIGURACIONES DE USUARIO
-- =========================================
CREATE TABLE configuraciones_usuario (
    id_configuracion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    tema ENUM('claro', 'oscuro', 'sistema') DEFAULT 'sistema',
    idioma VARCHAR(10) DEFAULT 'es',
    notificar_like BOOLEAN DEFAULT TRUE,
    notificar_comentario BOOLEAN DEFAULT TRUE,
    notificar_seguimiento BOOLEAN DEFAULT TRUE,
    notificar_mencion BOOLEAN DEFAULT TRUE,
    contenido_nsfw BOOLEAN DEFAULT FALSE,
    perfil_privado BOOLEAN DEFAULT FALSE,
    mostrar_ultima_conexion BOOLEAN DEFAULT TRUE,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- =========================================
-- SANCIONES
-- =========================================
CREATE TABLE sanciones (
    id_sancion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    razon VARCHAR(255),
    fecha_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_finalizacion TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- =========================================
-- REPORTES
-- =========================================
CREATE TABLE reportes (
    id_reporte INT AUTO_INCREMENT PRIMARY KEY,
    id_reportante INT NOT NULL,
    id_reportado INT NOT NULL,
    razon VARCHAR(255) NOT NULL,
    descripcion VARCHAR(1000),
    estado ENUM('pendiente', 'en revisión', 'resuelto', 'rechazado') DEFAULT 'pendiente',
    fecha_reporte TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_reportante) REFERENCES usuarios(id),
    FOREIGN KEY (id_reportado) REFERENCES usuarios(id)
);
