import { test, expect } from '../../src/fixtures';
import { Product } from '../../src/api/ToolshopApi';

test.describe('Products API', () => {
  test('product list returns products with a name and a positive price', { tag: '@smoke' }, async ({ api }) => {
    const response = await api.getProducts();

    expect(response.status()).toBe(200);
    const body = await response.json();
    const products: Product[] = body.data;

    expect(products.length).toBeGreaterThan(0);
    for (const product of products) {
      expect(product.name).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
    }
  });
});
