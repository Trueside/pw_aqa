import type { Page, Locator } from '@playwright/test'

export interface ElementOwner {
  readonly page: Page
  readonly root: Page | Locator
}