const { defineConfig } = require('cypress');
const { readdirSync } = require('node:fs');
module.exports = defineConfig({
  screenshotsFolder: 'test-results/cypress', downloadsFolder: 'test-results/downloads', video: false,
  numTestsKeptInMemory: 0, manageBrowserMemory: true,
  expose: { chartDemoPages: readdirSync('demo').filter(name => name.endsWith('.html') && name !== 'index.html').sort() },
  e2e: { specPattern: 'test/compat/e2e/*.cy.js', supportFile: false }
});