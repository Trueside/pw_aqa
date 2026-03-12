import { ActionService } from '#/_core/actions/action.service.js'
import type { ElementOwner } from '#/_core/elements/element.owner.js'
import { Locator } from '@playwright/test'

export abstract class UIElement {
  protected readonly locator: Locator
  protected readonly owner: ElementOwner
  protected readonly actions: ActionService

  constructor(locator: Locator, owner: ElementOwner) {
    this.locator = locator
    this.owner = owner
    this.actions = new ActionService()
  }

  async hover(): Promise<void> {
    await this.actions.hover(this.locator)
  }

  async waitVisible(): Promise<void> {
    await this.actions.waitVisible(this.locator)
  }
}