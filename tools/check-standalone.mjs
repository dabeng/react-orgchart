import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, preview } from 'vite';
import react from '@vitejs/plugin-react';
import { chromium } from '@playwright/test';

// Build a consumer with only the files offered in the source panel and the packaged library.
const repo = fileURLToPath(new URL('../', import.meta.url));
const root = await mkdtemp(join(repo, '.standalone-check-'));
let server, browser;
try {
  const examples = join(repo, 'demo', 'examples');
  const ids = await readdir(examples);
  for (const id of ids) {
    const folder = join(root, 'examples', id);
    await mkdir(folder, { recursive: true });
    for (const file of await readdir(join(examples, id))) {
      if (file !== 'Demo.tsx') await cp(join(examples, id, file), join(folder, file));
    }
  }
  const pkg = JSON.parse(await readFile(join(repo, 'package.json'), 'utf8'));
  const lib = join(root, 'node_modules', ...pkg.name.split('/'));
  await mkdir(lib, { recursive: true });
  await cp(join(repo, 'dist'), join(lib, 'dist'), { recursive: true });
  await writeFile(join(lib, 'package.json'), JSON.stringify({ name: pkg.name, type: pkg.type, exports: pkg.exports }));
  await cp(join(repo, 'public', 'demo'), join(root, 'public', 'demo'), {
    recursive: true, filter: path => !path.endsWith('.html'),
  });
  await writeFile(join(root, 'index.html'), '<link rel="stylesheet" href="/demo/css/fontawesome.min.css"><div id="root"></div><script type="module" src="/main.tsx"></script>');
  await writeFile(join(root, 'main.tsx'), `
    import { createRoot } from 'react-dom/client';
    const files = import.meta.glob('./examples/*/Example.tsx');
    const { default: Example } = await files['./examples/' + location.hash.slice(1) + '/Example.tsx']();
    createRoot(document.querySelector('#root')).render(<Example />);
  `);
  const config = { root, configFile: false, base: '/consumer/', logLevel: 'error' };
  await build({ ...config, plugins: [react()], build: { target: 'esnext' } });
  server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } });
  const url = `http://127.0.0.1:${server.httpServer.address().port}/consumer/`;
  browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  for (const id of ids) {
    // Full navigation also detects accidental dependencies on CSS/scripts from a previous demo.
    await page.goto(`${url}?demo=${id}#${id}`);
    await page.locator('.orgchart .node').first().waitFor({ timeout: 20000 });
    if (id === '10000-nodes') assert.equal(await page.locator('.orgchart .node').count(), 10000);
    if (id === 'edit-chart') {
      await page.locator('.orgchart .node .title').first().click();
      await page.getByRole('button', { name: 'Add child' }).click();
      await page.getByText('New colleague', { exact: true }).waitFor();
    }
    if (id === 'get-hierarchy' || id === 'get-flat-datasource') {
      await page.getByRole('button', { name: /^Export / }).click();
      assert.match(await page.locator('pre').innerText(), /Lao Lao/);
    }
    if (id === 'filter-node') {
      await page.getByLabel('Filter').fill('Dan Dan');
      await page.locator('.orgchart .node').filter({ hasText: 'Dan Dan' }).first().waitFor();
      assert.equal(await page.locator('#n2').count(), 0);
    }
    if (id === 'ondemand-loading-data') {
      await page.getByRole('button', { name: 'Load children' }).first().click();
      await page.getByRole('button', { name: 'Children loaded' }).waitFor();
    }
    if (id === 'export-chart-pdf') {
      const download = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Export' }).click();
      assert.match((await download).suggestedFilename(), /\.pdf$/);
    }
    assert.deepEqual(errors, [], id);
  }
  console.log(`${ids.length} standalone React examples mounted from the displayed files.`);
} finally {
  await browser?.close();
  await server?.close();
  await rm(root, { force: true, recursive: true });
}
