import type { Root, Element, Text } from 'hast';
import { visit } from 'unist-util-visit';

const CALLOUT_RE = /^\[!(\w+)\][\s]*(.*)/;

const CALLOUT_META: Record<string, { icon: string; color: string }> = {
  abstract:  { icon: '◈', color: 'blue' },
  summary:   { icon: '◈', color: 'blue' },
  tldr:      { icon: '◈', color: 'blue' },
  info:      { icon: 'ℹ', color: 'blue' },
  note:      { icon: '◉', color: 'blue' },
  tip:       { icon: '◆', color: 'green' },
  hint:      { icon: '◆', color: 'green' },
  success:   { icon: '✓', color: 'green' },
  check:     { icon: '✓', color: 'green' },
  done:      { icon: '✓', color: 'green' },
  warning:   { icon: '⚠', color: 'amber' },
  caution:   { icon: '⚠', color: 'amber' },
  attention: { icon: '⚠', color: 'amber' },
  danger:    { icon: '✕', color: 'red' },
  error:     { icon: '✕', color: 'red' },
  bug:       { icon: '⊗', color: 'red' },
  failure:   { icon: '✗', color: 'red' },
  example:   { icon: '◇', color: 'purple' },
  question:  { icon: '?', color: 'amber' },
  help:      { icon: '?', color: 'amber' },
  faq:       { icon: '?', color: 'amber' },
  quote:     { icon: '❝', color: 'gray' },
  cite:      { icon: '❝', color: 'gray' },
};

function getFirstText(el: Element): string {
  for (const child of el.children) {
    if (child.type === 'text') return child.value;
    if (child.type === 'element') {
      const t = getFirstText(child as Element);
      if (t) return t;
    }
  }
  return '';
}

export function rehypeCallouts() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element, index, parent) => {
      if (node.tagName !== 'blockquote' || !parent || index === undefined) return;

      // Find the first paragraph-like child
      const firstBlock = node.children.find(
        (c): c is Element => c.type === 'element' && (c.tagName === 'p' || c.tagName === 'div')
      );
      if (!firstBlock) return;

      const firstText = getFirstText(firstBlock).trim();
      const match = firstText.match(CALLOUT_RE);
      if (!match) return;

      const type = match[1].toLowerCase();
      const title = match[2].trim();
      const meta = CALLOUT_META[type] ?? { icon: '●', color: 'gray' };

      // Strip the "[!type] title" text from the first block
      stripCalloutMarker(firstBlock, match[0]);

      // Build replacement element
      const callout: Element = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: [`callout callout-${meta.color}`],
        },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['callout-header'] },
            children: [
              {
                type: 'element',
                tagName: 'span',
                properties: { className: ['callout-icon'] },
                children: [{ type: 'text', value: meta.icon }],
              },
              {
                type: 'element',
                tagName: 'span',
                properties: { className: ['callout-title'] },
                children: [{ type: 'text', value: title || capitalize(type) }],
              },
            ],
          },
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['callout-body'] },
            children: node.children as Element[],
          },
        ],
      };

      parent.children[index] = callout;
    });
  };
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function stripCalloutMarker(el: Element, marker: string) {
  for (const child of el.children) {
    if (child.type === 'text') {
      const t = child as Text;
      if (t.value.trimStart().startsWith(marker.trimStart())) {
        t.value = t.value.replace(marker, '').trimStart();
        // remove leading newline
        if (t.value.startsWith('\n')) t.value = t.value.slice(1);
        return true;
      }
    }
    if (child.type === 'element') {
      if (stripCalloutMarker(child as Element, marker)) return true;
    }
  }
  return false;
}
