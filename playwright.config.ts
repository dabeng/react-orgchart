import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test/e2e', outputDir: './test-results/playwright', workers: 3, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4197/react-orgchart/', screenshot: 'only-on-failure' },
  projects: [1200, 390].map(width => ({ name: `${width}px`, use: { viewport: { width, height: 844 } } })),
  webServer: {
    command: 'npm run build:demo -- --base=/react-orgchart/ && vite preview --base=/react-orgchart/ --host 127.0.0.1 --port 4197 --strictPort',
    url: 'http://127.0.0.1:4197/react-orgchart/', reuseExistingServer: false,
  }
});