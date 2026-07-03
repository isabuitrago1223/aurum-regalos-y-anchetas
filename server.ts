import 'dotenv/config';

console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);
console.log("DB:", process.env.DB_NAME);

import express from 'express';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import { createServer as createViteServer } from 'vite';
import { swaggerSpec } from './src/config/swagger.ts';
import productRouter from './src/routes/product.routes.ts';
import { errorHandler } from './src/middlewares/error.middleware.ts';
import { Database } from './src/config/db.ts';

async function startServer() {
  // Inicializar la Base de Datos (MySQL o Fallback JSON)
  await Database.init();

  const app = express();
  const PORT = 3000;

  // Middleware para parsear JSON
  app.use(express.json());

  // Desactivar caché para todas las peticiones a la API para asegurar frescura de datos en Swagger/Catálogo
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
  });

  // Log de peticiones entrantes para auditoría
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // Ruta principal de documentación interactiva Swagger
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Rutas de la API de Productos (Catálogo)
  app.use('/api/products', productRouter);

  // Redirección amigable a Swagger o API help si entran a /api
  app.get('/api', (req, res) => {
    res.json({
      name: 'Aurum API',
      version: '1.0.0',
      swagger_docs: '/api-docs',
      endpoints: {
        get_all_products: 'GET /api/products',
        get_product_by_id: 'GET /api/products/:id',
        create_product: 'POST /api/products',
        delete_product: 'DELETE /api/products/:id'
      }
    });
  });

  // Configuración de Vite como middleware para desarrollo o servicio estático en producción
  if (process.env.NODE_ENV !== 'production') {
    console.log('Iniciando Express en modo DESARROLLO con Vite middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Iniciando Express en modo PRODUCCIÓN sirviendo archivos estáticos...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Middleware global de manejo de errores
  app.use(errorHandler);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`====================================================`);
    console.log(`✨ Aurum Server iniciado exitosamente!`);
    console.log(`📱 Catálogo Web: http://localhost:${PORT}`);
    console.log(`📘 Pruebas Swagger API: http://localhost:${PORT}/api-docs`);
    console.log(`====================================================`);
  });
}

startServer().catch((error) => {
  console.error('Error fatal al iniciar el servidor de Aurum:', error);
});
