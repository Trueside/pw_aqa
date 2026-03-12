import type { ComponentSchema } from "#/_core/components/component.schema.js"
import type { ComponentInstanceMap } from "#/_core/components/component.instance.map.js"
import type { Page } from "@playwright/test"

export function instantiateComponents<T extends ComponentSchema>(
  page: Page,
  schema: T
): ComponentInstanceMap<T> {

  const result = {} as ComponentInstanceMap<T>

  for (const [key, ComponentClass] of Object.entries(schema) as [keyof T, T[keyof T]][]) {
    result[key] = new ComponentClass(page) as ComponentInstanceMap<T>[typeof key]
  }
  return result
}