import { Page } from '@playwright/test';
import * as fs from 'fs';

export async function captureScreenshot(
    page: Page,
    screenshotName: string
) {

    if (!fs.existsSync('screenshots')) {
        fs.mkdirSync('screenshots', { recursive: true });
    }

    await page.screenshot({
        path: `screenshots/${screenshotName}.png`,
        fullPage: true
    });

}