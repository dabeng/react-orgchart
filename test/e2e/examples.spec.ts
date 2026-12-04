import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';

for (const name of readdirSync('demo').filter(file => file.endsWith('.html') && file !== 'index.html')) {
  test(name, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`demo/${name}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#chart-container .orgchart .node').first()).toBeVisible({ timeout: 15000 });
    const id = name.replace(/\.html$/, '');
    await expect(page.locator('.main-panel [data-demo]')).toHaveAttribute('data-demo', id);
    const usage = await page.locator('#source-code code').textContent();
    expect(usage?.replace(/\r\n/g, '\n')).toBe(readFileSync(`demo/examples/${id}/Example.tsx`, 'utf8').replace(/\r\n/g, '\n'));
    expect(usage).toContain("from '@dabeng/react-orgchart'");
    expect(usage).not.toMatch(/Workbench|useDemo|src\/library/);
    await expect(page.getByRole('tablist', { name: 'Source files' }).getByRole('tab', { name: /workbench|^Demo\.tsx$|useDemo/i })).toHaveCount(0);
    await expect(page.locator('iframe')).toHaveCount(0);
    const total = await page.locator('#chart-container .orgchart .node').count();
    await expect(page.locator('.metrics')).toContainText(`${total.toLocaleString('en-US')} nodes`);
    if (id === '10000-nodes') expect(total).toBe(10000);
    expect(errors).toEqual([]);
  });
}

test('React entry: collapse using the keyboard, then change navigation options', async ({ page }) => {
  await page.goto('home.html');
  const root = page.locator('#director');
  await root.hover();
  const toggle = root.getByRole('button', { name: 'Toggle child nodes' });
  await toggle.press('Enter');
  await expect(page.locator('#engineering')).toBeHidden();
  await root.hover();
  await toggle.press('Space');
  await expect(page.locator('#engineering')).toBeVisible();
  await page.getByLabel('Minimap').check();
  await expect(page.locator('.orgchart-minimap-node').first()).toBeVisible();
  await page.getByLabel('Direction').selectOption('l2r');
  await expect(page.locator('.orgchart')).toHaveClass(/l2r/);
});

for (const extension of ['png', 'pdf']) {
  test(`exports a real ${extension} download`, async ({ page }) => {
    await page.goto(`demo/export-chart${extension === 'pdf' ? '-pdf' : ''}.html`);
    const download = page.waitForEvent('download');
    await page.locator('.toolbar').getByRole('button', { name: 'Export', exact: true }).click();
    expect((await download).suggestedFilename()).toMatch(new RegExp(`\\.${extension}$`, 'i'));
    await expect(page.locator('.mask')).toBeHidden();
  });
}