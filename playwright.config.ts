import { defineConfig } from '@playwright/test';

/** The browser file in BROWSER_FILE, or the installed Chrome */
const browser = process.env.BROWSER_FILE
	? { launchOptions: { executablePath: process.env.BROWSER_FILE } }
	: { channel: 'chrome' };

export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	workers: 4,
	use: { baseURL: 'http://localhost:4191', ...browser },
	webServer: { command: 'node scripts/serve.mjs 4191', port: 4191, reuseExistingServer: false }
});
