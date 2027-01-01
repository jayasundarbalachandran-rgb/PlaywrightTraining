import { test, expect, chromium, webkit } from '@playwright/test';

test('Playwright homepage title in Microsoft Edge', async () => {
    const browser = await chromium.launch({ channel: 'msedge' });
    try {
        const page = await browser.newPage();
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle(/playwright/i);
        console.log('Playwright title:', await page.title());
    } finally {
        await browser.close();
    }
});

test('Selenium homepage title in WebKit', async () => {
    const browser = await webkit.launch();
    try {
        const page = await browser.newPage();
        await page.goto('https://www.selenium.dev/');
        await expect(page).toHaveTitle(/selenium/i);
        console.log('Selenium title:', await page.title());
    } finally {
        await browser.close();
    }
});
