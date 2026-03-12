import { Footer_ER } from "./elements/footer.er.js";
import { UIComponent } from "#/_core/ui.component.js";
import type { Page } from '@playwright/test';

export class FooterComponent extends UIComponent<typeof Footer_ER> {

  constructor(page: Page) {
    super(
      page,
      page.locator('#footer'),
      Footer_ER);
  }
}