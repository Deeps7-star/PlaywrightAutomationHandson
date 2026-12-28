
import { Page } from '@playwright/test';
import fs from 'fs';

export async function captureScreenshot(
    page: Page,
    screenshotName: string
) {
    if (!fs.existsSync('screenshots')) {
        fs.mkdirSync('screenshots', { recursive: true });
    }

    // Generate date and timestamp
    const timestamp = new Date()
        .toISOString()
        .replace(/T/, '_')
        .replace(/:/g, '-')
        .replace(/\..+/, '');

    // Create unique screenshot filename
    const fileName = `${screenshotName}-${timestamp}.png`;

    await page.screenshot({
        path: `screenshots/${fileName}`,
        fullPage: true
    });
}
