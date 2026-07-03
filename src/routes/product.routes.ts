import { Router } from 'express';
import { ProductController } from '../controller/product.controller.js';
import { validateProduct } from '../middlewares/validation.middleware.js';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - description
 *         - price
 *         - image
 *         - category
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autoincremental único del producto.
 *           example: 1
 *         name:
 *           type: string
 *           description: El nombre del producto.
 *           example: "Ancheta Premium 'Golden Delight'"
 *         description:
 *           type: string
 *           description: Una descripción detallada pero corta del producto.
 *           example: "Selección exclusiva de vinos de reserva, quesos maduros y bombones artesanales..."
 *         price:
 *           type: number
 *           description: El precio de venta del producto en pesos colombianos.
 *           example: 185000
 *         image:
 *           type: string
 *           description: URL de la imagen representativa del producto.
 *           example: "https://images.unsplash.com/photo-1544816155-12df9643f363"
 *         category:
 *           type: string
 *           enum: [anchetas, desayunos, decoraciones]
 *           description: La categoría de Aurum a la que pertenece.
 *           example: "anchetas"
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           description: Etiquetas o tags adicionales para filtrar el producto.
 *           example: ["Premium", "Gourmet", "Regalo"]
 *     
 *     ProductInput:
 *       type: object
 *       required:
 *         - name
 *         - description
 *         - price
 *         - image
 *         - category
 *       properties:
 *         name:
 *           type: string
 *           example: "Desayuno Sorpresa 'Golden Sunrise'"
 *         description:
 *           type: string
 *           example: "Delicioso waffle de chocolate, fresas frescas, capuchino caliente y jugo de naranja, servido en elegante charola."
 *         price:
 *           type: number
 *           example: 85000
 *         image:
 *           type: string
 *           example: "https://images.unsplash.com/photo-1495214783159-3503fd1b572d"
 *         category:
 *           type: string
 *           enum: [anchetas, desayunos, decoraciones]
 *           example: "desayunos"
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example: ["Sorpresa", "Dulce"]
 * 
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           example: "El campo 'name' es obligatorio."
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Obtener todos los productos del catálogo
 *     description: Retorna la lista completa de anchetas, desayunos y decoraciones disponibles en Aurum.
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos obtenida exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', ProductController.getAllProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Obtener un producto por su ID
 *     description: Obtiene los detalles específicos de un producto del catálogo usando su identificador numérico.
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del producto a consultar.
 *     responses:
 *       200:
 *         description: Producto encontrado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: ID inválido proporcionado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', ProductController.getProductById);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Crear un nuevo producto en el catálogo
 *     description: Registra una nueva ancheta, desayuno o decoración en la base de datos de Aurum.
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Producto creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Producto creado exitosamente."
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       400:
 *         description: Datos de entrada inválidos o faltantes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/', validateProduct, ProductController.createProduct);
/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Actualizar un producto existente
 *     description: Actualiza la información de un producto del catálogo utilizando su ID.
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto a actualizar.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Producto actualizado exitosamente."
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put('/:id', validateProduct, ProductController.updateProduct);
/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Eliminar un producto del catálogo
 *     description: Elimina de forma permanente un producto de Aurum por su ID.
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numérico del producto a eliminar.
 *     responses:
 *       200:
 *         description: Producto eliminado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Producto con ID 3 eliminado exitosamente."
 *                 id:
 *                   type: integer
 *                   example: 3
 *       400:
 *         description: ID inválido proporcionado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Producto no encontrado en el catálogo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete('/:id', ProductController.deleteProduct);

export default router;
