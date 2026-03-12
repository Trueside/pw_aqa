import type { ElementKind, WaitStrategy, SelectorKind } from './types/index.js'

interface ElementSchema {
  element: ElementKind
  selector: string
  selectorSort?: SelectorKind
  wait?: WaitStrategy
  comment?: string
}

export type ElementSchemaMap = Record<string, ElementSchema>