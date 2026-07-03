import { Database } from '../config/db.js';
import { Product } from '../utils/initialData.js';

const parseTags = (tagsField: any): string[] => {
  if (!tagsField) return [];

  if (Array.isArray(tagsField)) {
    return tagsField;
  }

  try {
    const parsed = JSON.parse(tagsField);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export class ProductModel {

  /**
   * Obtener todos los productos
   */
  public static async getAll(): Promise<Product[]> {
    const rows = await Database.query<any[]>(
      'SELECT * FROM products'
    );

    return rows.map(row => ({
      id: row.id,
      name: row.name,
      description: row.description,
      price: Number(row.price),
      image: row.image,
      category: row.category,
      tags: parseTags(row.tags)
    }));
  }

  /**
   * Obtener un producto por ID
   */
  public static async getById(id: number): Promise<Product | null> {
    const rows = await Database.query<any[]>(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];

    return {
      id: row.id,
      name: row.name,
      description: row.description,
      price: Number(row.price),
      image: row.image,
      category: row.category,
      tags: parseTags(row.tags)
    };
  }

  /**
   * Crear un producto
   */
  public static async create(
    data: Omit<Product, 'id'>
  ): Promise<Product> {

    const result: any = await Database.query(
      `INSERT INTO products
      (name, description, price, image, category, tags)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.description,
        data.price,
        data.image,
        data.category,
        JSON.stringify(data.tags)
      ]
    );

    return {
      id: result.insertId,
      ...data
    };
  }

  /**
   * Actualizar un producto
   */
  public static async update(
    id: number,
    data: Omit<Product, 'id'>
  ): Promise<Product | null> {

    const result: any = await Database.query(
      `UPDATE products
      SET
        name = ?,
        description = ?,
        price = ?,
        image = ?,
        category = ?,
        tags = ?
      WHERE id = ?`,
      [
        data.name,
        data.description,
        data.price,
        data.image,
        data.category,
        JSON.stringify(data.tags),
        id
      ]
    );

    if (result.affectedRows === 0) {
      return null;
    }

    return {
      id,
      ...data
    };
  }

  /**
   * Eliminar un producto
   */
  public static async delete(id: number): Promise<boolean> {

    const result: any = await Database.query(
      'DELETE FROM products WHERE id = ?',
      [id]
    );

    return result.affectedRows > 0;
  }

}