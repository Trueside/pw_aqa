import type { ElementOwner } from '#/_core/elements/element.owner.js'
import type { ElementSchemaMap } from '#/_core/elements/element.registry.js'
import type { ElementInstanceMap } from '#/_core/elements/element.instance.map.js'
import { instantiateElements } from '#/_core/factories/element.factory.js'
import { Page, Locator } from '@playwright/test'

//WTF is double extends?
// export abstract class UIComponent<T extends ElementSchemaMap> extends BasePage {
export abstract class UIComponent<T extends ElementSchemaMap> implements ElementOwner {
  protected readonly _page: Page
  protected readonly _root: Locator
  readonly element: ElementInstanceMap<T>

  constructor(page: Page, root: Locator, schema: T) {
    this._page = page
    this._root = root
    this.element = instantiateElements(this, schema)
  }
  // WTF why this word works when get page() exists? 
  public get page(): Page {
    return this._page
  }

  public get root(): Locator {
    return this._root
  }
}