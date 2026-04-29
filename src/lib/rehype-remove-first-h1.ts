import type { Root, Element } from 'hast';
import { visit, SKIP } from 'unist-util-visit';

export function rehypeRemoveFirstH1() {
  return (tree: Root) => {
    let done = false;
    visit(tree, 'element', (node: Element, index, parent) => {
      if (!done && node.tagName === 'h1' && parent && index !== undefined) {
        parent.children.splice(index, 1);
        done = true;
        return [SKIP, index];
      }
    });
  };
}
