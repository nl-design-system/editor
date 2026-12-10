import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';
import alias from './vite.alias';

export default defineConfig({
  resolve: {
    ...alias,
  },
  test: {
    browser: {
      enabled: true,
      headless: true,
      instances: [{ browser: 'chromium' }],
      provider: playwright(),
    },
    include: ['src/**/*.test.ts'],
  },
});
