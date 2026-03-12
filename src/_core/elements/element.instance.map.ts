import type { ElementSchemaMap } from './element.registry.js'
import type { ElementClassRegistry } from './element.class.registry.js'

export type ElementInstanceMap<T extends ElementSchemaMap> = {
  // WTF is тип, который превращает объект в ключи
  [K in keyof T]: InstanceType <(typeof ElementClassRegistry)[T[K]['element']]>
}