import { instantiateComponents } from "#/_core/factories/component.factory.js"
import type { ComponentInstanceMap } from "#/_core/components/component.instance.map.js"
import type { ComponentSchema } from "#/_core/components/component.schema.js"
import type { ElementOwner } from '#/_core/elements/element.owner.js'
import { env } from '#/_configs/environment.instance.js'
import { Page } from '@playwright/test'

export abstract class BasePage implements ElementOwner{
  protected readonly _page: Page
  protected readonly baseUrl: string
  protected abstract readonly path: string

  constructor(page: Page) {
    this._page = page
    this.baseUrl = env.baseUrl
  }

  protected initComponents<T extends ComponentSchema>(schema: T): ComponentInstanceMap<T> {
    return instantiateComponents(this._page, schema)
  }

  public get page(): Page {
    return this._page
  }

  public get root(): Page {
    return this._page
  }

  async open() {
    await this._page.goto(this.baseUrl + this.path)
  }
}