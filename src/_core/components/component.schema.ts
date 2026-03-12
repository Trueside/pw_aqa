import type { UIComponent } from "#/_core/ui.component.js"

//WTF how it works
export type ComponentConstructor<T extends UIComponent<any> = UIComponent<any>> =
  new (...args: any[]) => T

export type ComponentSchema = Record<string, ComponentConstructor>