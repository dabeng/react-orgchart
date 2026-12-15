import cypress from 'cypress';
import { build, preview } from 'vite';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
const report = 'test-results/compat.json';
rmSync(report, { force: true });
let finished = false;
process.on('exit', () => { if (!finished && !process.exitCode) process.exitCode = 1; });
const site = { build: { outDir: 'test-results/compat-site' }, logLevel: 'error' };
// Cypress reads stdin; an EOF in a headless shell must not make Vite exit mid-suite.
process.env.CI = 'true';
await build(site);
const server = await preview({ ...site, preview: { host: '127.0.0.1', port: 0 } });
const baseUrl = `http://127.0.0.1:${server.httpServer.address().port}/`;
console.log(`Cypress preview: ${baseUrl}`);
try {
  const result = await cypress.run({ browser: process.env.CYPRESS_BROWSER || 'electron', spec: process.argv[2],
    config: { baseUrl }, ...(process.argv[3] && { expose: { collapsePagePattern: process.argv[3] } }) });
  mkdirSync('test-results', { recursive: true });
  writeFileSync(report, JSON.stringify({ passed: result.totalPassed, total: result.totalTests,
    failures: result.failures || result.runs?.flatMap(run => run.tests?.filter(test => test.state === 'failed').map(test => ({
      spec: run.spec.name, title: test.title.join(' / '), error: test.displayError
    })) ?? []) }, null, 2));
  finished = true;
  process.exitCode = result.failures || result.totalFailed || !result.totalTests ? 1 : 0;
} finally { await server.close(); }