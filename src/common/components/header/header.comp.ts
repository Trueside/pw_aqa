import { Header_ER } from './elements/header.er.js'
import { UIComponent } from "#/_core/ui.component.js";
import type { Page } from '@playwright/test';

export class HeaderComponent extends UIComponent<typeof Header_ER> {

  constructor(page: Page) {
    super(
      page,
      page.locator('#header'),
      Header_ER
    )
  }
}