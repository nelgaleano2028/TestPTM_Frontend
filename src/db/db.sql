CREATE DATABASE IF NOT EXISTS crud_app;

USE crud_app;

CREATE TABLE Producto(
    id INT(10) NOT NULL,
    nombre VARCHAR(60) NOT NULL,
    descripcion VARCHAR(200),
    precio DECIMAL(10, 2) NOT NULL,
    cantidad_stock INT(6),
    PRIMARY KEY (id)
);