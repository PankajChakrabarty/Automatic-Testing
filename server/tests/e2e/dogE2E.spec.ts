import { test, expect } from '@playwright/test';

const URL = 'http://localhost:5173'; 

test.describe('Dog App E2E Tests', () => {

  // TEST 3: Positive E2E - Page Load
  test('should load a dog image on page load', async ({ page }) => {
    await page.goto(URL);
    
    // Instead of waiting for a network event, we wait for the image 
    // to have a valid source starting with https
    const dogImage = page.locator('img');
    await expect(dogImage).toHaveAttribute('src', /^https:\/\//, { timeout: 10000 });
    await expect(dogImage).toBeVisible();
  });

  // TEST 4: Positive E2E - Button Click
  test('should load a new dog image when button is clicked', async ({ page }) => {
    await page.goto(URL);
    
    // Find the button (it usually is the only button or has "Next" / "Fetch")
    const button = page.getByRole('button');
    await button.click();

    const dogImage = page.locator('img');
    // Wait for the image to exist and have a valid URL
    await expect(dogImage).toHaveAttribute('src', /^https:\/\//, { timeout: 10000 });
  });

  // TEST 5: Negative E2E - API Failure
  test('should show error message when API call fails', async ({ page }) => {
    // Intercept and fail the call
    await page.route('**/api/dogs/random', route => route.abort());
    
    await page.goto(URL);

    // Look for an element containing "error" (case insensitive)
    const errorElement = page.locator('text=/error/i');
    await expect(errorElement).toBeVisible();
  });
});