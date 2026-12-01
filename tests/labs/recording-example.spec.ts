import { test, expect } from '@playwright/test';


test('search', async ({ page }) => {
    await page.routeFromHAR('./recordings/openlibrary.har', {
        url: '**/openlibrary.org/**'
    });

    await page.goto('/search');
    await page.getByRole('textbox', { name: 'Search by title, author, or' }).click();
    await page.getByRole('textbox', { name: 'Search by title, author, or' }).fill('The Sun Also Rises');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('heading', { name: 'The Sun Also Rises' }).isVisible();

    await expect(page).toHaveScreenshot('aerch-page.png');
});