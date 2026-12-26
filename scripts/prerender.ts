import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { ALL_VALID_ROUTES, BRAND } from '../src/data/siteData';
import { buildJsonLdGraph, type PageSeoMeta } from '../src/lib/seo';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const indexFile = path.join(distDirectory, 'index.html');
const defaultOgImage = `${BRAND.siteUrl}/og-jahed-arven.jpg`;
const defaultOgImageAlt = 'WordPress and analytics workspace with a coastal view';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function pageHead(meta: PageSeoMeta | null): string {
  const title = meta?.title ?? `Page not found | ${BRAND.name}`;
  const description = meta?.description ?? 'The requested page could not be found.';
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${meta ? 'index, follow' : 'noindex, nofollow'}" />`,
  ];

  if (!meta) return tags.join('\n    ');

  const canonicalUrl = `${BRAND.siteUrl}${meta.canonicalPath === '/' ? '' : meta.canonicalPath}`;
  const article = meta.pageType === 'Article';
  const ogImage = meta.ogImage ? new URL(meta.ogImage, BRAND.siteUrl).href : defaultOgImage;
  const ogImageAlt = meta.ogImageAlt ?? defaultOgImageAlt;
  const jsonLd = JSON.stringify(buildJsonLdGraph(meta)).replace(/</g, '\\u003c');

  tags.push(
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${article ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
    ...(ogImage === defaultOgImage ? [
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
    ] : []),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<script id="jahed-arven-jsonld" type="application/ld+json">${jsonLd}</script>`
  );

  return tags.join('\n    ');
}

function renderDocument(template: string, markup: string, meta: PageSeoMeta | null): string {
  if (!template.includes('<!-- ROUTE_META -->')) {
    throw new Error('The HTML shell is missing the ROUTE_META insertion point.');
  }
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('The HTML shell is missing the empty React root.');
  }

  return template
    .replace('<!-- ROUTE_META -->', pageHead(meta))
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

const template = await readFile(indexFile, 'utf8');
const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.ts'),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App, getSeoMetaForPath } = await vite.ssrLoadModule('/src/App.tsx') as {
    default: React.ComponentType<{ initialPath: string }>;
    getSeoMetaForPath: (route: string) => PageSeoMeta | null;
  };

  const routes = [...ALL_VALID_ROUTES].sort((left, right) => left.localeCompare(right));
  for (const route of routes) {
    const meta = getSeoMetaForPath(route);
    if (!meta) throw new Error(`No SEO metadata was defined for valid route ${route}.`);

    const markup = renderToString(React.createElement(App, { initialPath: route }));
    const html = renderDocument(template, markup, meta);
    const outputFile = route === '/' ? indexFile : path.join(distDirectory, `${route.slice(1)}.html`);
    await mkdir(path.dirname(outputFile), { recursive: true });
    await writeFile(outputFile, html);
  }

  const notFoundMarkup = renderToString(
    React.createElement(App, { initialPath: '/__not_found__' })
  );
  await writeFile(
    path.join(distDirectory, '404.html'),
    renderDocument(template, notFoundMarkup, null)
  );

  console.log(`Prerendered ${routes.length} routes and a noindex 404 page.`);
} finally {
  await vite.close();
}