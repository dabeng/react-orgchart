import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test/e2e', outputDir: './test-results/playwright', workers: 3, reporter: 'list',
  use: { screenshot: 'only-on-failure' },
  projects: [1200, 390].map(width => ({ name: `${width}px`, use: { viewport: { width, height: 844 } } })),
  webServer: {
    command: 'npm run build:demo -- --base=/react-orgchart/ && node tools/preview-tests.mjs',
    wait: { stdout: /Test preview: (?<playwright_test_base_url>http:\/\/127\.0\.0\.1:\d+\/react-orgchart\/)/ },
  }
});