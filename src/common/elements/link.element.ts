import { UIElement } from '#/_core/ui.element.js'

export class LinkElement extends UIElement {

  async follow(): Promise<void> {
    await this.actions.click(this.locator)
  }
}