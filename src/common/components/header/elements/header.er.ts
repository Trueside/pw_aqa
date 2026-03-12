import type { ElementSchemaMap } from '#/_core/elements/element.registry.js'

export const Header_ER = {
  home: {
    element: 'link',
    selector: '//a[@href="/" and contains(text(),"Home")]',
    selectorSort: 'xpath',
    wait: 'visible'
  },
  products: {
    element: 'link',
    selector: '//a[@href="/products" and contains(text(),"Products")]',
    selectorSort: 'xpath',
    wait: 'visible'
  },
  cart: {
    element: 'link',
    selector: '//a[@href="/view_cart" and contains(text(),"Cart")]',
    selectorSort: 'xpath',
    wait: 'visible'
  },
   signup_login: {
    element: 'link',
    selector: '//a[@href="/login" and contains(text()," Signup / Login")]',
    selectorSort: 'xpath',
    wait: 'visible'
  }
} as const satisfies ElementSchemaMap;