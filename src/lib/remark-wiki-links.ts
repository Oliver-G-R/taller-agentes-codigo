import type { Root, Text, Link, PhrasingContent } from 'mdast';
import { visit, SKIP } from 'unist-util-visit';

const WIKI_LINK_RE = /\[\[([^\]]+)\]\]/g;

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // quita acentos
    .replace(/[¿?¡!:]/g, '')          // quita puntuación especial
    .replace(/[–—]/g, '-')            // normaliza guiones
    .replace(/\s+/g, ' ')
    .trim();
}

export function remarkWikiLinks(rawMap: Record<string, string>) {
  // Construye un mapa normalizado en paralelo al raw
  const normMap: Record<string, string> = {};
  for (const [key, url] of Object.entries(rawMap)) {
    normMap[normalize(key)] = url;
  }

  function resolve(page: string): { url: string; anchor: string } | null {
    // Separa ancla de sección: [[Page#Section]] → page="Page", anchor="#Section"
    const hashIdx = page.indexOf('#');
    const pageName = hashIdx !== -1 ? page.slice(0, hashIdx).trim() : page.trim();
    const anchor   = hashIdx !== -1 ? page.slice(hashIdx) : '';

    const url = rawMap[pageName] ?? normMap[normalize(pageName)] ?? null;
    if (!url) return null;
    return { url: url + anchor, anchor };
  }

  return (tree: Root) => {
    visit(tree, 'text', (node: Text, index, parent) => {
      if (!parent || index === undefined) return;

      const parts: PhrasingContent[] = [];
      let last = 0;
      let match: RegExpExecArray | null;

      WIKI_LINK_RE.lastIndex = 0;
      while ((match = WIKI_LINK_RE.exec(node.value)) !== null) {
        if (match.index > last) {
          parts.push({ type: 'text', value: node.value.slice(last, match.index) });
        }

        // Soporta [[Page|Display]] y [[Page#section|Display]]
        const pipeIdx = match[1].indexOf('|');
        const inner   = pipeIdx !== -1 ? match[1].slice(0, pipeIdx) : match[1];
        const display = pipeIdx !== -1 ? match[1].slice(pipeIdx + 1).trim() : inner.split('#')[0].trim();

        const resolved = resolve(inner);

        if (resolved) {
          parts.push({
            type: 'link',
            url: resolved.url,
            children: [{ type: 'text', value: display }],
          } as Link);
        } else {
          // No resolvible: texto limpio sin corchetes
          parts.push({ type: 'text', value: display });
        }

        last = match.index + match[0].length;
      }

      if (parts.length === 0) return;
      if (last < node.value.length) {
        parts.push({ type: 'text', value: node.value.slice(last) });
      }

      parent.children.splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });
  };
}
