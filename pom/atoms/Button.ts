import { expect, Locator, Page } from '@playwright/test'
import { BaseAtom } from './BaseAtom'

export class Button extends BaseAtom {
  constructor(container: Page | Locator, dataTestId: string, className?: string) {
    super(container, dataTestId)
    this.atomLoc = className
      ? container.locator(`${className}[data-name="${dataTestId}"]`)
      : container.getByTestId(dataTestId)
  }
  async click(): Promise<void> {
    await this.atomLoc.click()
  }
  async checkEnabled(enabled = true): Promise<void> {
    await expect(this.atomLoc).toBeEnabled({ enabled: enabled })
  }
}
