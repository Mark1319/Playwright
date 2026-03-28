import { expect, test } from '@playwright/test';
import { chromium } from 'playwright';
const { page } = require('@playwright/test');


const browser = await chromium.launch();
test('firstTest',async ({page}) => {
  // const page = await browser.newPage();
  await page.goto('https://playwright.dev');
  await page.getByRole('link', { name: 'Get started' }).click();
  console.log(await page.title());
  expect(await page.title()).toBe('Fast and reliable end-to-end testing for modern web apps | Playwright');
  await browser.close();
});
