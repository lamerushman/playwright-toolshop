import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // A product page URL includes the product id, so it is set by openById()
  path = '/';

  readonly productName: Locator;
  readonly addToCartButton: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.getByTestId('product-name');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

  async openById(productId: string): Promise<void> {
    this.path = `/product/${productId}`;
    await this.open();
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
