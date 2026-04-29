// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { readdirSync, readFileSync } from 'fs';
import { resolve } from 'path';
import matter from 'gray-matter';
import { remarkWikiLinks } from './src/lib/remark-wiki-links.ts';
import { rehypeCallouts } from './src/lib/rehype-callouts.ts';
import { rehypeRemoveFirstH1 } from './src/lib/rehype-remove-first-h1.ts';

/**
 * Builds a map of { "Page Title" | "Alias" -> "/collection/slug" }
 * by reading frontmatter from every content file — no hardcoding.
 */
function buildWikiLinkMap() {
  const map = {};
  const entries = [
    { dir: 'src/content/teoria', prefix: '/teoria/' },
    { dir: 'src/content/practicas', prefix: '/practicas/' },
  ];

  for (const { dir, prefix } of entries) {
    let files;
    try {
      files = readdirSync(dir);
    } catch {
      continue;
    }

    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      const id = file.slice(0, -3);
      const url = prefix + id;
      const src = readFileSync(resolve(dir, file), 'utf-8');
      const { data } = matter(src);

      if (data.title) map[data.title] = url;
      for (const alias of data.aliases ?? []) map[alias] = url;
      // También indexa por el nombre de archivo original (sin extensión)
      // para que [[Practica 1 - Instalacion y Setup]] resuelva aunque el
      // frontmatter tenga "Práctica 1: Instalación y Setup"
      map[id.replace(/-/g, ' ')] = url;
    }
  }

  return map;
}

const wikiLinkMap = buildWikiLinkMap();

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [[remarkWikiLinks, wikiLinkMap]],
    rehypePlugins: [rehypeCallouts, rehypeRemoveFirstH1],
    shikiConfig: {
      theme: 'one-dark-pro',
      transformers: [
        {
          pre(node) {
            const lang = this.options.lang;
            if (lang) node.properties['data-language'] = lang;
          },
        },
      ],
    },
  },
});
