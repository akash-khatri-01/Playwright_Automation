// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'cluster';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
 // retries: 1,
  //workers : 2,
  timeout: 30*1000,
  expect: {
           timeout: 50*1000,
  },
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot : 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  },


});
module.exports = config

