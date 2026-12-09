import { test, expect } from '../../src/fixtures';

test.describe('Cart', () => {
  test('CRT-01 adding a product updates the cart badge', { tag: '@smoke' }, async ({ api, productPage }) => {
    // Arrange: get test data through the API (fast and stable) instead of clicking around
    const product = await api.getFirstProduct();

    // Act
    await productPage.openById(product.id);
    await expect(productPage.productName).toHaveText(product.name);
    await productPage.addToCart();

    // Assert
    await expect(productPage.cartQuantity).toHaveText('1');
  });

  // TODO (Phase 3): CRT-04 removing the last item shows the empty-cart state
});
