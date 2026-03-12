import { Locator } from '@playwright/test'

export class ActionService {

  async click(locator: Locator) {
    await locator.click()
  }

  async fill(locator: Locator, value: string) {
    await locator.fill(value)
  }

  async hover(locator: Locator) {
    await locator.hover()
  }

  async waitVisible(locator: Locator) {
    await locator.waitFor({ state: 'visible' })
  }
}