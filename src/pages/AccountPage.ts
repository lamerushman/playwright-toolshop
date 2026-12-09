import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly path = '/account';

  readonly pageTitle: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByTestId('page-title');
    this.userMenu = page.getByTestId('nav-menu');
  }
}
