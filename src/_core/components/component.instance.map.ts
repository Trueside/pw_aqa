import type { ComponentSchema } from "./component.schema.js"

export type ComponentInstanceMap<T extends ComponentSchema> = {
  [K in keyof T]: InstanceType<T[K]>
}