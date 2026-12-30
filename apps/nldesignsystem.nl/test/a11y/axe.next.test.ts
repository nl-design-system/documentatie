import { expect, test, type Page } from '@playwright/test';
import { AxeResults } from 'axe-core';
import { exclusionsNext } from './a11y-exclusions.ts';
import { analyzeAccessibility, getPathnamesFromSitemap, getDisabledRules, saveViolationsReport } from './test-setup.ts';

const CONFIG = {
  baseUrl: 'http://localhost:4321',
  failOnImpact: ['critical', 'serious', 'moderate'],
  reportPath: './tmp/axe.next.json',
  sitemap: '/sitemap-index.xml',
  sitemapDir: './dist',
};

const violations: AxeResults[] = [];

test.describe('Accessibility features', () => {
  const pathnames = getPathnamesFromSitemap(CONFIG.sitemapDir, CONFIG.sitemap);
  // .filter((pathname) => !shouldSkipRoute(pathname));

  pathnames.forEach((pathname) => {
    test(pathname, async ({ page }) => {
      await verifyPageAccessibility(page, pathname);
    });
  });

  test.afterAll(async () => {
    await saveViolationsReport(violations, CONFIG.reportPath);
  });
});

async function verifyPageAccessibility(page: Page, pathname: string): Promise<void> {
  const url = CONFIG.baseUrl + pathname;
  await page.goto(url, { waitUntil: 'domcontentloaded' });

  const isAxeDisabled = (await page.locator('meta[name="axe"][content="false"]').count()) > 0;
  test.skip(isAxeDisabled, 'Skipped because of <meta name="axe" content="false">');

  const disabledRules = getDisabledRules(pathname, exclusionsNext);
  const results = await analyzeAccessibility(page, disabledRules);

  violations.push(results);

  const violationsWhichFail = results.violations.filter((v) => CONFIG.failOnImpact.includes(v.impact || ''));

  const violationsWhichFailSummaries = violationsWhichFail.map(
    (violation) => `[${violation.id}] ${violation.description}`,
  );

  if (violationsWhichFail.length > 0) {
    console.log(violationsWhichFail);
    console.log(violationsWhichFail.map((violation) => violation.nodes));
  }

  expect(violationsWhichFailSummaries).toEqual([]);
}
