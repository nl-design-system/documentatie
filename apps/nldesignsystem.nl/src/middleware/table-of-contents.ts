import type { MiddlewareHandler } from 'astro';
import * as cheerio from 'cheerio';

interface Item {
  label: string;
  id?: string;
}

function escapeHtml(value: string | undefined) {
  return value
    ? value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
    : value;
}

function buildTocItem(item: Item) {
  const id = escapeHtml(item.id);
  const label = escapeHtml(item.label);

  return item.id
    ? `<li class="ams-unordered-list__item"><a class="nl-link" href="#${id}">${label}</a></li>`
    : `<li class="ams-unordered-list__item">${label}</li>`;
}

function buildToc(items: Item[]) {
  return items.map(buildTocItem).join('');
}

export const onRequest: MiddlewareHandler = async (_context, next) => {
  const response = await next();
  const html = await response.text();
  const $ = cheerio.load(html);

  const tableOfContentsElement = $('ma-table-of-contents');

  if (tableOfContentsElement.length) {
    const h2List: Item[] = [];

    $('main h2').each((_index, element) => {
      const label = $(element).text();
      const id = $(element).attr('id');
      if (label.toLowerCase() !== 'inhoudsopgave') {
        h2List.push({ id, label });
      }
    });

    $(tableOfContentsElement).find('ul').append(buildToc(h2List));
  }

  return new Response($.html(), {
    headers: response.headers,
    status: 200,
  });
};
