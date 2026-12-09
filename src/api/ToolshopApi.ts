import { APIRequestContext, APIResponse } from '@playwright/test';

/** Shape of one product in the API response (only the fields we use). */
export interface Product {
  id: string;
  name: string;
  price: number;
}

/**
 * Small wrapper around the Toolshop REST API.
 * Tests call readable methods instead of repeating URLs and request bodies.
 * Uses Playwright's built-in `request` (APIRequestContext): no extra library needed.
 */
export class ToolshopApi {
  constructor(
    private readonly request: APIRequestContext,
    private readonly apiUrl: string,
  ) {}

  login(email: string, password: string): Promise<APIResponse> {
    return this.request.post(`${this.apiUrl}/users/login`, { data: { email, password } });
  }

  getProducts(): Promise<APIResponse> {
    return this.request.get(`${this.apiUrl}/products`);
  }

  /** Handy for test-data setup, e.g. "give me any product to put in the cart". */
  async getFirstProduct(): Promise<Product> {
    const response = await this.getProducts();
    if (!response.ok()) throw new Error(`GET /products failed: ${response.status()}`);
    const body = await response.json();
    return body.data[0] as Product;
  }

  // TODO (Phase 5): add register(), createCart(), addToCart(cartId, productId), getInvoices(token)
}
