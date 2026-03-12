import { Section_ER } from './elements/section.er.js';
import { UIComponent } from '#/_core/ui.component.js'
import type { Page } from '@playwright/test';

export class SectionComponent extends UIComponent<typeof Section_ER> {

  constructor(page: Page) {
    super(
      page,
      page.locator('section'),
      Section_ER
    )
  }
}