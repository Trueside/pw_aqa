import { Slider_ER } from './elements/slider.er.js';
import { UIComponent } from '#/_core/ui.component.js'
import type { Page } from '@playwright/test';

export class SliderComponent extends UIComponent<typeof Slider_ER> {

  constructor(page: Page) {
    super(
      page,
      page.locator('#slider'), 
      Slider_ER
      )
  }
}