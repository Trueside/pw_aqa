import type { ElementKind } from "./types/element.kind.js";
import type { ElementConstructor } from "./element.constructor.js";
import { 
    ButtonElement, 
    CheckboxElement, 
    InputElement, 
    LinkElement, 
    DropDownElement,
    TextElement 
} from "#/common/elements/index.js";

export const ElementClassRegistry: Record<ElementKind, ElementConstructor> = {
    button: ButtonElement,
    input: InputElement,
    checkbox: CheckboxElement,
    link: LinkElement,
    text: TextElement,
    dropdown: DropDownElement
}