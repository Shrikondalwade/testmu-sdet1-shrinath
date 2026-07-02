const { defineConfig } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({

    testDir: './tests',

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    retries: 1,

    workers: 2,

    fullyParallel: true,

    reporter: [
        ['list'],
        ['html', { outputFolder: 'reports/html', open: 'never' }]
    ],

    use: {

        baseURL: process.env.BASE_URL,

        headless: false,   // 👈 IMPORTANT: opens browser UI

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure',

        video: 'retain-on-failure',

        actionTimeout: 15000,

        navigationTimeout: 30000,

        ignoreHTTPSErrors: true
    },

    projects: [

        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
                viewport: { width: 1440, height: 900 }
            }
        },

        {
            name: 'firefox',
            use: {
                browserName: 'firefox',
                viewport: { width: 1440, height: 900 }
            }
        },

        {
            name: 'webkit',
            use: {
                browserName: 'webkit',
                viewport: { width: 1440, height: 900 }
            }
        }

    ],

    outputDir: 'test-results'
});