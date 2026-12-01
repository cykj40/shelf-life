import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	testIgnore: ['**/labs/fixtures/**', '**/labs/broken-traces/**'],
	webServer: {
		command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173',
		url: 'http://127.0.0.1:4173',
		// The default 60s budget covers a full cold production build plus
		// preview startup, which exceeds it on a cold Windows checkout.
		timeout: 180_000,
		reuseExistingServer: !process.env.CI
	},
	use: {
		baseURL: 'http://127.0.0.1:4173'
	},
	projects: [
		{
			name: 'setup',
			testMatch: /auth\.setup\.ts/
		},
		{
			name: 'chromium',
			testIgnore: [
				'**/labs/fixtures/**',
				'**/labs/broken-traces/**',
				/auth\.setup\.ts/,
				/recording-example\.spec\.ts/
			]
		},
		{
			name: 'chromium-authenticated',
			testMatch: /recording-example\.spec\.ts/,
			use: {
				storageState: 'playwright/.authentication/user.json'
			},
			dependencies: ['setup']
		}
	],
	reporter: [
		['html', { open: 'never', outputFolder: 'playwright-reporter/html' }],
		['json', { outputFile: 'playwright-report/report.json' }],
		['list']
	]
});
