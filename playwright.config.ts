import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test/e2e', workers: 3, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4189', screenshot: 'only-on-failure' },
  projects: [1200, 390].map(width => ({ name: `${width}px`, use: { viewport: { width, height: 844 } } })),
  webServer: { command: 'npm run dev -- --host 127.0.0.1 --port 4189 --strictPort', url: 'http://127.0.0.1:4189', reuseExistingServer: !process.env.CI }
});