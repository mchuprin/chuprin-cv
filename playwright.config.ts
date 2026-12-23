import { defineConfig } from '@playwright/test'

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/'
const baseURL = 'http://127.0.0.1:4173' + base

export default defineConfig({
    testDir: './tests/e2e',
    forbidOnly: !!process.env.CI,
    use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
    webServer: {
        command: `pnpm exec vite preview --host 127.0.0.1 --port 4173 --strictPort --outDir out --base ${base}`,
        url: baseURL + 'en/'
    }
})
