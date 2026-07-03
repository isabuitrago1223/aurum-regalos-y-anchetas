import swaggerJSDoc from 'swagger-jsdoc';

const swaggerOptions: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Aurum API - Regalos, Anchetas, Desayunos y Decoraciones',
      version: '1.0.0',
      description: 'API interactiva para gestionar el catálogo de Aurum. Permite crear, listar, consultar por ID y eliminar productos de manera persistente.',
      contact: {
        name: 'Soporte Técnico de Aurum',
        email: 'soporte@aurum.com'
      }
    },
    servers: [
      {
        url: '',
        description: 'Servidor Local (AI Studio Preview)'
      }
    ]
  },
  // Buscar definiciones en los archivos de rutas
  apis: ['./src/routes/*.ts', './src/routes/*.js', './src/routes/product.routes.ts']
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
