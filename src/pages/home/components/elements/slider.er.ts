import type { ElementSchemaMap } from '#/_core/elements/element.registry.js'

export const Slider_ER = {
    next_slide: {
      element: 'button',
      selector: '',
      wait:'visible'
    },
    previos_slide: {
      element: 'button',
      selector: '',
      wait:'visible'
    }
} as const satisfies ElementSchemaMap;