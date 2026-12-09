import { Page } from '@playwright/test';

/**
 * Parent class for all page objects.
 * Put things here that EVERY page needs, and nothing else.
 */
export abstract class BasePage {
  /** Path relative to baseURL, e.g. '/auth/login'. Each page must define it. */
  abstract readonly path: string;

  // `protected readonly page` creates a property that child classes can use
  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }
}
