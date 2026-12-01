import { expect, Locator, Page } from '@playwright/test'

import { AuthorizedPage } from './AuthorizedPage'

export class ServerErrorPage extends AuthorizedPage {
  readonly page: Page
  readonly serverError: Locator
  // add more locators here

  constructor(page: Page) {
    super(page)
    this.page = page
    this.serverError = page.getByTestId('serverError-title')
  }

  async checkServerErrorPageVisible(): Promise<void> {
    await expect(this.serverError).toBeVisible()
  }
}
