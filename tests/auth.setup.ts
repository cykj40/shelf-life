import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { expect, test as setup } from '@playwright/test';

const authFile = path.join('playwright', '.authentication', 'user.json');

setup('authenticate', async ({ page }) => {
	await mkdir(path.dirname(authFile), { recursive: true });
	await page.goto('/login');
	await page.getByLabel('Email').fill('fartay@femail.com');
	await page.getByLabel('Password').fill('Farting21');
	await page.getByRole('button', { name: 'Sign in' }).click();
	await expect(page).toHaveURL('/shelf');
	await page.context().storageState({ path: authFile });
});
