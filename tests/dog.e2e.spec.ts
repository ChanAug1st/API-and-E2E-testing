import { test, expect } from '@playwright/test';

test('dog image loads when page is opened', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.waitForResponse(response =>
    response.url().includes('/api/dogs/random') &&
    response.status() === 200
  );

  const img = page.locator('img');

  const src = await img.getAttribute('src');

  expect(src).toBeTruthy();

  expect(src?.startsWith('https://')).toBeTruthy();

});



test('dog image is retrieved successfully when button is clicked', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.waitForResponse(response =>
    response.url().includes('/api/dogs/random') &&
    response.status() === 200
  );

  const button = page.getByRole('button');

  await button.click();

  await page.waitForResponse(response =>
    response.url().includes('/api/dogs/random') &&
    response.status() === 200
  );

  const img = page.locator('img');
  const src = await img.getAttribute('src');

  expect(src).toBeTruthy();

  expect(src?.startsWith('https://')).toBeTruthy();

});

test('shows error when API call fails', async ({ page }) => {

  await page.route('**/api/dogs/random', route => {
    route.abort();
  });

  await page.goto('http://localhost:5173');

  const errorElement = page.locator('text=/error/i');

  await expect(errorElement).toBeVisible();

});