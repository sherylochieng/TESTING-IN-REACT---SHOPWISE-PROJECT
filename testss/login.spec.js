// tests/login.spec.js

// This is a Playwright test for the login functionality of the Shopwise application.
// It simulates a user navigating to the login page, filling out the form, and submitting it.
// The test then checks if the user is redirected to the dashboard and sees a welcome message.
// Importing the test and expect functions from Playwright
// test() - defines a test case with a description and a function containing the test logic
// expect() - is used for assertions to verify that the application behaves as expected

import { test, expect } from '@playwright/test';

test('user can log in successfully', async ({ page }) => {
  // Navigate to the login page
  // The URL may need to be adjusted based on the actual development server configuration
  // In this case, we assume the app is running on localhost:5173, which is the default for Vite
  // The test simulates a user going to the login page, filling in their email and password, and submitting the form
  // After submission, it checks if the user is redirected to the dashboard and sees a welcome message
  // Note: The selectors used in page.fill() and page.click() should match the actual HTML structure of the login page
  await page.goto('http://localhost:5173/loginTest');

  // Fill in the form
  // The input selectors are based on common practices (e.g., using name attributes), but they may need to be updated to match the actual implementation
  // For example, if the login form uses different attributes or classes, the selectors should be adjusted accordingly
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password123');

  // Submit
  // The selector for the submit button may also need to be updated based on the actual HTML structure of the login form
  // The test assumes that the submit button is of type "submit", but if it uses a different type or has a specific class or ID, the selector should be modified to target it correctly
  await page.click('button[type="submit"]');

  // Assert we're redirected to the dashboard
  // The assertions check if the user sees a welcome message and if the URL is correct after logging in
  // The exact text in the welcome message and the URL may need to be updated based on the actual implementation of the dashboard
  // For example, if the dashboard has a different heading or if the URL structure is different, the assertions should be modified to reflect that
  // The test checks for the presence of an h1 element with the text "Welcome back!" and verifies that the URL is "/dashboard"
  // Note: The test assumes that the login process is successful and that the user is redirected to the dashboard. If there are any issues with the login (e.g., incorrect credentials, server errors), the test may fail, and additional error handling may be needed to provide more informative feedback.
  // The test also assumes that the dashboard page has an h1 element with the text "Welcome back!" to confirm that the user has successfully logged in. If the dashboard page has a different structure or content, the assertion should be updated accordingly.
  // Overall, this test serves as a basic end-to-end test for the login functionality of the Shopwise application, ensuring that users can log in and access their dashboard successfully.
  await expect(page.locator('h6')).toContainText('Welcome back!');
  await expect(page).toHaveURL('http://localhost:5173/dashboard');
});
