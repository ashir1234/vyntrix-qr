import { isValidElement, type ReactNode } from "react";

const WORDS_PER_MINUTE = 230;

export function countWords(node: ReactNode): number {
  if (node == null || typeof node === "boolean") return 0;
  if (typeof node === "string" || typeof node === "number") {
    return String(node).trim().split(/\s+/).filter(Boolean).length;
  }
  if (Array.isArray(node)) {
    return node.reduce((sum, child) => sum + countWords(child), 0);
  }
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    return countWords(props.children);
  }
  return 0;
}

/** Call plain function components so word count sees their text, not an empty wrapper. */
export function unwrap(node: ReactNode, depth = 0): ReactNode {
  if (depth > 4 || !isValidElement(node) || typeof node.type !== "function") {
    return node;
  }
  const rendered = (node.type as (props: unknown) => ReactNode)(node.props);
  return unwrap(rendered, depth + 1);
}

export function readingMinutes(node: ReactNode) {
  return Math.max(1, Math.round(countWords(node) / WORDS_PER_MINUTE));
}
