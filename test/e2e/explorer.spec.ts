import { expect, test } from '@playwright/test';

test('directory navigation, share URLs and actual source files work on Pages', async ({ page, viewport }) => {
  await page.goto('?demo=reload-data');
  await page.getByRole('button', { name: 'Chart 2' }).click();
  await expect(page).toHaveTitle('React OrgChart');
  await expect(page.locator('.metrics')).toContainText('3 nodes');
  await page.getByRole('tab', { name: 'chart-2.json' }).click();
  await expect(page.locator('#source-code')).toContainText('"name": "Su Miao"');
  const small = viewport!.width < 760;
  if (small) await page.getByRole('button', { name: 'Demos', exact: true }).click();
  else {
    await page.getByRole('button', { name: 'Collapse demos' }).click();
    await expect(page.locator('nav')).toBeHidden();
    await page.getByRole('button', { name: 'Expand demos' }).click();
  }
  await page.getByLabel('Search demos').fill('minimap');
  await page.getByRole('navigation').getByRole('link', { name: 'Minimap' }).click();
  await expect(page.locator('#source-code')).toContainText('minimap: true');
  await expect(page.locator('.orgchart-minimap-node').first()).toBeVisible();
  await expect(page).toHaveTitle('React OrgChart');
  if (small) await expect(page.locator('nav')).toBeHidden();
  await expect(page.getByRole('link', { name: /^Direct link/ })).toHaveAttribute('href', '/react-orgchart/demo/minimap.html');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport!.width);
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Reload data' })).toBeVisible();
});

test('edits, guarded moves and JSON replacement update the real chart and inspector', async ({ page }) => {
  await page.goto('demo/edit-chart.html');
  await page.locator('#n2 > .title').click();
  await page.getByLabel('New node name', { exact: true }).fill('Futsal');
  await page.getByRole('button', { name: 'Add node row' }).click();
  await page.getByLabel('New node name 2').fill('Beach football');
  await page.getByRole('button', { name: 'Add children' }).click();
  await expect(page.locator('.metrics')).toContainText('6 nodes');
  await page.getByLabel('Move target').selectOption({ label: 'Futsal' });
  await page.getByLabel('Move node', { exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('cannot be moved');
  await page.locator('#new-1 > .title').click();
  await page.getByLabel('Move target').selectOption({ label: 'Basketball' });
  await page.getByLabel('Move node', { exact: true }).click();
  await page.getByRole('tab', { name: 'Reporting path' }).click();
  const path = JSON.parse(await page.locator('#data-output pre').innerText());
  expect(path.map((node: { name: string }) => node.name)).toEqual(['Ball game', 'Basketball', 'Futsal']);
  await page.getByRole('tab', { name: 'Datasource', exact: true }).click();
  await page.getByLabel('JSON datasource').fill('[{"id":1,"parent_id":1}]');
  await page.getByRole('button', { name: 'Apply JSON' }).click();
  await expect(page.getByRole('alert')).toContainText('root');
  await expect(page.locator('#new-1')).toBeVisible();
  await page.getByLabel('JSON datasource').fill('{"id":"replacement","name":"Edited chart"}');
  await page.getByRole('button', { name: 'Apply JSON' }).click();
  await expect(page.locator('#replacement')).toHaveText('Edited chart');
  await expect(page.locator('#chart-container .node')).toHaveCount(1);
});

test('filter respects ancestor paths and restores the chosen depth', async ({ page }) => {
  await page.goto('demo/#local-datasource');
  await page.getByRole('button', { name: 'Collapse all' }).click();
  await expect(page.locator('#n6')).toBeHidden();
  await page.getByLabel('Filter nodes').fill('Dan Dan');
  await expect(page.locator('#n6')).toBeVisible();
  await expect(page.locator('#n3')).toBeVisible();
  await expect(page.locator('#n2')).toBeHidden();
  await page.getByLabel('Clear filter').click();
  await expect(page.locator('#n6')).toBeHidden();
  await page.getByLabel('Expansion depth').fill('3');
  await page.getByLabel('Apply depth').click();
  await expect(page.locator('#n4')).toBeVisible();
  await expect(page.locator('#n6')).toBeHidden();
  await page.getByLabel('Expansion depth').fill('0');
  await page.getByLabel('Apply depth').click();
  await expect(page.locator('#n1')).toBeHidden();
  await page.getByLabel('Expand all').click();
  await expect(page.locator('#n6')).toBeVisible();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect(page.locator('#chart-container .orgchart')).not.toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Reset view' }).click();
  await expect(page.locator('#chart-container .orgchart')).toHaveCSS('transform', 'none');
});

test('reporting and relationship highlights follow the selected node', async ({ page }) => {
  await page.goto('#/report-path');
  await page.locator('.node > .title').filter({ hasText: /^Dan Dan$/ }).click();
  await page.getByRole('button', { name: 'Draw reporting path' }).click();
  const path = JSON.parse(await page.locator('#data-output pre').innerText());
  await expect(page.locator('[data-report-path]')).toHaveCount(path.length);
  expect(path.length).toBeGreaterThan(1);
  await page.getByRole('button', { name: 'Clear reporting path' }).click();
  await expect(page.locator('[data-report-path]')).toHaveCount(0);
  await page.goto('demo/get-related-nodes.html');
  await page.locator('.node > .title').filter({ hasText: /^Hei Hei$/ }).click();
  await expect(page.locator('#chart-container [data-node-relation=parent]')).toHaveCount(1);
  expect(JSON.parse(await page.locator('#data-output pre').innerText()).children.exist).toBe(true);
});

test('on-demand requests load real descendants and ancestors once', async ({ page }) => {
  await page.goto('demo/ondemand-loading-data.html');
  await page.locator('#n3').getByRole('button', { name: 'Load children' }).click();
  await expect(page.locator('#n6 > .title')).toHaveText('Er Dan');
  await expect(page.locator('#n3 .load-button')).toBeDisabled();
  await page.getByRole('button', { name: 'Load ancestors' }).click();
  await expect(page.locator('#n0')).toBeVisible();
  await expect(page.locator('#n1')).toHaveAttribute('data-parent', 'n0');
  await expect(page.locator('#chart-container .node')).toHaveCount(14);
});
