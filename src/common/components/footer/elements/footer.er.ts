import type { ElementSchemaMap } from '#/_core/elements/element.registry.js'

export const Footer_ER = {
  subscribe: {
    element: 'button',
    selector: '#subscribe',
    selectorSort: 'css',
    wait: 'visible'
  },
  susbscribe_email: {
    element: 'input',
    selector: '#susbscribe_email',
    selectorSort: 'css',
    wait: 'visible'
  },
} as const satisfies ElementSchemaMap;