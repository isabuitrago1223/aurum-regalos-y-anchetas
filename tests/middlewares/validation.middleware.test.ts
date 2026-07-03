import { describe, expect, jest, test } from '@jest/globals';
import { validateProduct } from '../../src/middlewares/validation.middleware';

const validProduct = {
  name: 'Ancheta Premium',
  description: 'Regalo elegante con productos gourmet.',
  price: 150000,
  image: 'https://example.com/product.jpg',
  category: 'anchetas',
  tags: ['Gourmet', 'Regalo'],
};

function createResponse() {
  return {
    statusCode: 200,
    body: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
}

describe('validateProduct', () => {
  test('permite un producto valido', () => {
    const req = { body: validProduct };
    const res = createResponse();
    const next = jest.fn();

    validateProduct(req as any, res as any, next);

    expect(next).toHaveBeenCalled();
    expect(res.body).toBeUndefined();
  });

  test('rechaza un nombre vacio', () => {
    const req = { body: { ...validProduct, name: '   ' } };
    const res = createResponse();
    const next = jest.fn();

    validateProduct(req as any, res as any, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.statusCode).toBe(400);
  });
});