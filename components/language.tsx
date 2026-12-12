"use client";
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ReactNode,
} from "react";
import { translate } from "@/lib/i18n";

export const LanguageContext = createContext({
  hindi: false,
  setHindi: (_value: boolean) => {},
});
const translatedProperties = [
  "alt",
  "title",
  "placeholder",
  "aria-label",
  "description",
  "label",
];

/** React owns every update: no DOM text replacement, observers or external translation service. */
export function Localized({ children }: { children: ReactNode }) {
  const { hindi } = useContext(LanguageContext);
  const language = hindi ? "hi" : "en";
  function localise(node: ReactNode): ReactNode {
    if (typeof node === "string") return translate(node, language);
    if (Array.isArray(node)) return Children.map(node, localise);
    if (!isValidElement<Record<string, unknown>>(node)) return node;
    const properties: Record<string, unknown> = {};
    for (const key of translatedProperties) {
      if (typeof node.props[key] === "string")
        properties[key] = translate(node.props[key] as string, language);
    }
    if (node.props.children !== undefined)
      properties.children = localise(node.props.children as ReactNode);
    return cloneElement(node, properties);
  }
  return localise(children);
}
