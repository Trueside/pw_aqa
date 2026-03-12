import { UIElement } from '#/_core/ui.element.js'

export class InputElement extends UIElement {
    
  async fill(text: string): Promise<void> {
    await this.actions.fill(this.locator, text)
  }

  async clear(): Promise<void> {
    await this.actions.fill(this.locator, '')
  }
}