import { afterEach, describe, expect, test } from '@jest/globals';
import { Database } from '../../src/config/db';
import { ProductModel } from '../../src/models/product.model';

const originalQuery = Database.query;

afterEach(() => {
  Database.query = originalQuery;
});

describe('ProductModel', () => {
  test('getAll convierte filas de base de datos en productos', async () => {
    Database.query = async () => [
      {
        id: 1,
        name: 'Ancheta',
        description: 'Detalle premium',
        price: '185000.50',
        image: 'https://example.com/ancheta.jpg',
        category: 'anchetas',
        tags: '["Premium","Gourmet"]',
      },
    ] as any;

    const products = await ProductModel.getAll();

    expect(products[0].price).toBe(185000.5);
    expect(products[0].tags).toEqual(['Premium', 'Gourmet']);
  });

  test('getById retorna null si no existe', async () => {
    Database.query = async () => [] as any;

    const product = await ProductModel.getById(99);

    expect(product).toBeNull();
  });
});