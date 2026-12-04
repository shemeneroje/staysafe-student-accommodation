import { test, expect } from '@playwright/test';

test('staysafe homepage loads successfully', async ({ page }) => {
  await page.goto('http://localhost:5174');

  await expect(page).toHaveTitle(/StaySafe/);
  await expect(page.locator('body')).toBeVisible();
});

test('registration page loads successfully', async ({ page }) => {
  await page.goto('http://localhost:5174/register');

  await expect(page).toHaveURL(/register/);
  await expect(page.locator('form')).toBeVisible();
});

test('login page loads successfully', async ({ page }) => {
  await page.goto('http://localhost:5174/login');

  await expect(page).toHaveURL(/login/);
  await expect(page.locator('form')).toBeVisible();
});

test('accommodation page loads successfully', async ({ page }) => {
  await page.goto('http://localhost:5174/');

  await expect(page.locator('body')).toContainText(/accommodation/i);
});

test('accommodation search accepts a location', async ({ page }) => {
  await page.goto('http://localhost:5174/');

  const search = page.locator('input').first();
  await search.fill('Dublin');

  await expect(search).toHaveValue('Dublin');
});
