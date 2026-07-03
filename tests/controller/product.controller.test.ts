import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { ProductController } from '../../src/controller/product.controller';
import { ProductModel } from '../../src/models/product.model';

const originalGetById = ProductModel.getById;
const originalCreate = ProductModel.create;

afterEach(() => {
  ProductModel.getById = originalGetById;
  ProductModel.create = originalCreate;
});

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

describe('ProductController', () => {
  test('rechaza ids invalidos', async () => {
    const req = { params: { id: 'abc' } };
    const res = createResponse();
    const next = jest.fn();

    await ProductController.getProductById(req as any, res as any, next);

    expect(res.statusCode).toBe(400);
    expect(next).not.toHaveBeenCalled();
  });
});
