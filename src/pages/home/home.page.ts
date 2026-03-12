import type { ComponentInstanceMap } from "#/_core/components/component.instance.map.js"
import { HomeComponents } from './components/home.components.js';
import { BasePage } from '#/_core/base.page.js';
import type { Page } from '@playwright/test';

export class HomePage extends BasePage {
  protected readonly path = '/'
  readonly component: ComponentInstanceMap<typeof HomeComponents>

  constructor(page: Page) {
    super(page);
    this.component = this.initComponents(HomeComponents);
  }
}