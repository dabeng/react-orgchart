import { expect, test } from '@playwright/test';

test('changing palette preserves the graph, closed edges and SVG export colors', async ({ page }) => {
  await page.goto('demo/matrix-reporting.html');
  const graph = page.locator('.graph-chart'), lin = graph.locator('#lin');
  await lin.focus();
  await expect(page.locator('#responsibilities')).toContainText('Project delivery');
  await graph.locator('#project .graph-toggle').click();
  await expect(lin).toBeVisible();
  const path = graph.locator('path[data-from="eng"][data-to="lin"]');
  const before = await path.getAttribute('stroke'), route = await path.getAttribute('d');
  await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('blue');
  await expect(path).not.toHaveAttribute('stroke', before!);
  await expect(path).toHaveAttribute('d', route!);
  await expect(graph.locator('#project .graph-toggle')).toHaveAttribute('aria-expanded', 'false');
  await graph.locator('#eng .graph-toggle').click();
  await expect(lin).toBeHidden();
  await page.getByRole('tab', { name: 'Graph', exact: true }).click();
  expect(JSON.parse(await page.locator('#data-output pre').innerText()).edges).toHaveLength(3);
  await graph.locator('#project .graph-toggle').click();
  await expect(lin).toBeVisible();
  await expect(graph.locator('[data-kind=project]')).toHaveAttribute('stroke-dasharray', '6 4');
  const download = page.waitForEvent('download');
  await page.locator('.toolbar').getByRole('button', { name: 'Export', exact: true }).click();
  expect((await download).suggestedFilename()).toMatch(/\.png$/);
});

test('keyboard-only arrows move between visible relatives and Space toggles without losing focus', async ({ page }) => {
  await page.goto('demo/keyboard-navigation.html');
  const chart = page.locator('#chart-container'), root = chart.locator('#engineering');
  await root.focus();
  await expect(root.getByRole('button', { name: 'Toggle child nodes' })).toBeVisible();
  await page.keyboard.press('Space');
  await expect(chart.locator('#platform')).toBeVisible();
  await expect(chart.locator('.sliding')).toHaveCount(0);
  await page.keyboard.press('ArrowDown');
  await expect(chart.locator('#platform')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(chart.locator('#product')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(root).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(chart.locator('#product')).toBeHidden();
  await expect(chart.locator('.node[tabindex="0"]')).toHaveCount(1);
});

test('insertion and sorting move ordered branches, not copies of their cards', async ({ page }) => {
  await page.goto('demo/insert-siblings.html');
  await page.locator('#before').click();
  await page.locator('#after').click();
  await expect(page.locator('#result')).toHaveText('Platform → Team 1 → Team 2 → Design → Team 3 → Team 4 → Operations');
  await page.goto('demo/sort-siblings.html');
  await page.locator('#platform').focus();
  await page.locator('#platform > .bottomEdge').press('Enter');
  await expect(page.locator('#api')).toBeHidden();
  await page.locator('#ops').scrollIntoViewIfNeeded();
  await page.locator('#ops').evaluate(target => {
    const source = target.ownerDocument.getElementById('platform')!;
    const r = target.getBoundingClientRect();
    const opts = { bubbles: true, cancelable: true, clientX: r.right - 2, clientY: r.top + r.height / 2, dataTransfer: new DataTransfer() };
    source.dispatchEvent(new DragEvent('dragstart', opts));
    target.dispatchEvent(new DragEvent('dragover', opts));
    target.dispatchEvent(new DragEvent('drop', opts));
    source.dispatchEvent(new DragEvent('dragend', opts));
  });
  await page.locator('#order').click();
  await expect(page.locator('#result')).toHaveText('Director → Design → Operations → Platform → API');
  await expect(page.locator('#api')).toBeHidden();
});
