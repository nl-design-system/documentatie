import type { AstroIntegrationLogger } from 'astro';
import rehypeParse from 'rehype-parse';
import { unified } from 'unified';
import { describe, expect, test, vi } from 'vitest';
import { reportDeadLinks } from '../../dead-link-checker.ts';

const availablePaths = ['/', '/foo/', '/bar/', '/foo/sub/'];

/** Runs the plugin on a page at `filepath` that has one <a> per href. */
async function check(filepath: string, hrefs: string[]) {
  const html = hrefs.map((href) => `<a href="${href}">link</a>`).join('');

  // Mock logger and flag functions, the cast to `unknown` is required to tell TypeScript we are only interested in the `error` function.
  const error = vi.fn();
  const flag = vi.fn();
  const logger = { error } as unknown as AstroIntegrationLogger;

  const processor = unified()
    .use(rehypeParse)
    .use(reportDeadLinks(filepath, availablePaths, [], logger, flag));
  await processor.run(processor.parse(html));

  return { error, flag };
}

describe('reportDeadLinks', () => {
  test('resolves relative links against the page folder, not index.html', async () => {
    const { flag } = await check('foo/index.html', ['sub/', '../bar/', './', '?q=1', '/bar/']);

    expect(flag).not.toHaveBeenCalled();
  });

  test('skips same-page anchors, also on a page without a folder URL', async () => {
    const { flag } = await check('404.html', ['#main']);

    expect(flag).not.toHaveBeenCalled();
  });

  test('reports only the links that do not exist', async () => {
    const { error, flag } = await check('foo/index.html', ['missing/', '../bar/', '/gone']);

    expect(flag).toHaveBeenCalledOnce();
    expect(error).toHaveBeenCalledWith('/foo/:\n - /foo/missing/\n - /gone');
  });

  test('ignores external links', async () => {
    const { flag } = await check('foo/index.html', ['https://example.com/missing/']);

    expect(flag).not.toHaveBeenCalled();
  });
});
