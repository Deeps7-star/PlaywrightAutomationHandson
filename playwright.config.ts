
import { defineConfig, devices } from '@playwright/test';
import { getConfig } from './utils/configReader';

// 1. Read environment from command line
const selectedEnvironment = getConfig();

export default defineConfig({

    // 2. Test location
    testDir: './tests',

    // 3. Execution settings
    timeout: 30 * 1000,
    retries: process.env.CI ? 2 : 0,
    workers: 2,
    fullyParallel: true,

    // 4. Test reporting
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // 5. Start local server only for Local environment
    webServer: {
        command: 'npm run serve',
        url: 'http://127.0.0.1:3000',
        reuseExistingServer: !process.env.CI,
        timeout: 30000,
    },

    // 7. Shared browser settings
    use: {
        baseURL: selectedEnvironment.baseURL,
        headless: process.env.CI === 'true',
        screenshot: 'only-on-failure',
        video: 'off',
        trace: 'retain-on-failure',
        actionTimeout: 10 * 1000,
        navigationTimeout: 15 * 1000,
    },

    // 8. Browser configurations
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
                name: 'firefox',
                use: { ...devices['Desktop Firefox'] }
            },
    ],

});
