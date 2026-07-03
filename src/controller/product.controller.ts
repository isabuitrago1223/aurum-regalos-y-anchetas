import { Request, Response, NextFunction } from 'express';
import { ProductModel } from '../models/product.model.js';

export class ProductController {

  /**
   * GET /api/products
   * Obtener todos los productos.
   */
  public static async getAllProducts(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const products = await ProductModel.getAll();
      res.json(products);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/products/:id
   * Obtener un producto específico por ID.
   */
  public static async getProductById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);

      if (isNaN(id)) {
        res.status(400).json({
          error: 'El ID de producto proporcionado no es válido.'
        });
        return;
      }

      const product = await ProductModel.getById(id);

      if (!product) {
        res.status(404).json({
          error: `Producto con ID ${id} no encontrado.`
        });
        return;
      }

      res.json(product);

    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/products
   * Crear un nuevo producto.
   */
  public static async createProduct(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {

    try {

      const {
        name,
        description,
        price,
        image,
        category,
        tags
      } = req.body;

      const productData = {
        name,
        description,
        price,
        image,
        category,
        tags: tags || []
      };

      const newProduct = await ProductModel.create(productData);

      res.status(201).json({
        message: 'Producto creado exitosamente.',
        product: newProduct
      });

    } catch (error) {
      next(error);
    }

  }

  /**
   * PUT /api/products/:id
   * Actualizar un producto existente.
   */
  public static async updateProduct(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {

    try {

      const id = parseInt(req.params.id, 10);

      if (isNaN(id)) {
        res.status(400).json({
          error: 'El ID de producto proporcionado no es válido.'
        });
        return;
      }

      const {
        name,
        description,
        price,
        image,
        category,
        tags
      } = req.body;

      const updatedProduct = await ProductModel.update(id, {
        name,
        description,
        price,
        image,
        category,
        tags: tags || []
      });

      if (!updatedProduct) {
        res.status(404).json({
          error: `Producto con ID ${id} no encontrado.`
        });
        return;
      }

      res.json({
        message: 'Producto actualizado exitosamente.',
        product: updatedProduct
      });

    } catch (error) {
      next(error);
    }

  }

  /**
   * DELETE /api/products/:id
   * Eliminar un producto.
   */
  public static async deleteProduct(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {

    try {

      const id = parseInt(req.params.id, 10);

      if (isNaN(id)) {
        res.status(400).json({
          error: 'El ID de producto proporcionado no es válido.'
        });
        return;
      }

      const deleted = await ProductModel.delete(id);

      if (!deleted) {
        res.status(404).json({
          error: `No se pudo eliminar: Producto con ID ${id} no encontrado.`
        });
        return;
      }

      res.json({
        message: `Producto con ID ${id} eliminado exitosamente.`,
        id
      });

    } catch (error) {
      next(error);
    }

  }

}