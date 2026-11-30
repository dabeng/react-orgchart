import cypress from 'cypress';
import { createServer } from 'vite';
import { mkdirSync, writeFileSync } from 'node:fs';
const server = await createServer({ server: { host: '127.0.0.1', port: 4190 } });
await server.listen();
try {
  const result = await cypress.run({ browser: process.env.CYPRESS_BROWSER || 'chrome', spec: process.argv[2],
    config: { baseUrl: server.resolvedUrls.local[0], ...(process.argv[3] && { expose: { collapsePagePattern: process.argv[3] } }) } });
  mkdirSync('test-results', { recursive: true });
  writeFileSync('test-results/compat.json', JSON.stringify({ passed: result.totalPassed, total: result.totalTests,
    failures: result.failures || result.runs?.flatMap(run => run.tests?.filter(test => test.state === 'failed').map(test => ({
      spec: run.spec.name, title: test.title.join(' / '), error: test.displayError
    })) ?? []) }, null, 2));
  process.exitCode = result.failures || result.totalFailed ? 1 : 0;
} finally { await server.close(); }