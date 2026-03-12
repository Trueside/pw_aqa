import type { ElementOwner } from '#/_core/elements/element.owner.js'
import { ElementClassRegistry, ElementInstanceMap } from '#/_core/elements/index.js'
import type { ElementSchemaMap } from '#/_core/elements/index.js'

export function instantiateElements<T extends ElementSchemaMap>(
  owner: ElementOwner,
  scheme: T
): ElementInstanceMap<T> {

  const result = {} as ElementInstanceMap<T>
  // WTF is this
  for (const [key, meta] of Object.entries(scheme) as [keyof T, T[keyof T]][]) {
    const locator = owner.root.locator(meta.selector)
    const ElementClass = ElementClassRegistry[meta.element]

    result[key] =
      new ElementClass(locator, owner) as ElementInstanceMap<T>[typeof key]
  }
  return result
}