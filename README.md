#  Proyecto Aurum - Catálogo de Regalos y Anchetas

##  Descripción

Aurum es una aplicación web desarrollada para la gestión y visualización de un catálogo de productos, enfocada en la venta de anchetas, desayunos sorpresa y decoraciones.

El sistema permite consultar los productos disponibles, visualizar su información detallada y administrar un carrito de compras. Además, cuenta con una API REST documentada mediante Swagger y una base de datos MySQL para almacenar la información de los productos.

---

#  Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- Node.js
- Express
- TypeScript

### Base de Datos
- MySQL

### Documentación
- Swagger UI

### Pruebas
- Jest

---

#  Estructura del proyecto

```
Aurum
│
├── src
│   ├── components
│   ├── controller
│   ├── models
│   ├── routes
│   ├── middlewares
│   ├── config
│   ├── utils
│   └── assets
│
├── tests
├── package.json
├── server.ts
└── README.md
```

---

#  Funcionalidades

## Catálogo

- Visualizar productos
- Consultar detalle del producto
- Buscar productos por categoría

## Carrito de compras

- Agregar productos
- Eliminar productos
- Modificar cantidades
- Calcular el total
- Mostrar mensaje cuando el carrito está vacío
- Mostrar contador de productos

## API REST

- Obtener todos los productos
- Obtener un producto por ID
- Crear un producto
- Actualizar un producto
- Eliminar un producto

## Base de datos

- Conexión con MySQL
- Creación automática de la base de datos
- Creación automática de la tabla Products
- Inserción automática de productos iniciales

---

#  Endpoints disponibles

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | /api/products | Obtener todos los productos |
| GET | /api/products/{id} | Obtener producto por ID |
| POST | /api/products | Crear producto |
| PUT | /api/products/{id} | Actualizar producto |
| DELETE | /api/products/{id} | Eliminar producto |

---

#  Documentación de la API

Swagger está disponible en:

```
http://localhost:3000/api-docs
```

---

#  Instalación

## Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/aurum.git
```

## Entrar al proyecto

```bash
cd aurum
```

## Instalar dependencias

```bash
npm install
```

---

# Configuración

Crear un archivo `.env` con la siguiente información:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=aurum_db
```

---

# Ejecutar el proyecto

```bash
npm run dev
```

---

# Ejecutar pruebas

```bash
npm test
```

---

# Base de datos

Al iniciar el proyecto se realiza automáticamente:

- Creación de la base de datos.
- Creación de la tabla Products.
- Inserción de productos iniciales.

No es necesario crear la base de datos manualmente.

---

# Arquitectura

El proyecto implementa una arquitectura basada en capas:

- Routes
- Controller
- Model
- Database

Flujo:

```
Cliente
    ↓
Routes
    ↓
Controller
    ↓
Model
    ↓
Database
    ↓
MySQL
```

---

# Equipo de desarrollo

Proyecto desarrollado como trabajo académico para la asignatura de Ingeniería de Software.

Integrantes:

- Isabela Buitrago
- Tatiana Vanegas
- Karen Galeano

---
