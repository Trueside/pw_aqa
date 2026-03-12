import type { UIElement } from '#/_core/ui.element.js'
import type { Locator } from '@playwright/test'
import type { ElementOwner } from '#/_core/elements/element.owner.js'

export type ElementConstructor<T extends UIElement = UIElement> =
  new (locator: Locator, owner: ElementOwner) => T