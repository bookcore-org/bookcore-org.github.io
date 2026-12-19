import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	workers: 4,
	use: { baseURL: 'http://localhost:4191', channel: 'chrome' },
	webServer: { command: 'node scripts/serve.mjs 4191', port: 4191, reuseExistingServer: false }
});
