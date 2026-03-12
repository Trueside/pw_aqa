import { HeaderComponent, FooterComponent } from '#/common/components/index.js'
import { HomePage } from '#/pages/index.js'
import { Page, test as base } from '@playwright/test'

class PageFactory {
  constructor(private page: Page) { }

  home() { return new HomePage(this.page) }
  header() { return new HeaderComponent(this.page) }
  footer() { return new FooterComponent(this.page) }
}

type Fixtures = { pages: PageFactory }

export const test = base.extend<Fixtures>({
  pages: async ({ page }, use) => {
    await use(new PageFactory(page))
  }
})