import { UIElement } from '#/_core/ui.element.js'

export class ButtonElement extends UIElement {

  async press(): Promise<void> {
    await this.actions.click(this.locator)
  }
}