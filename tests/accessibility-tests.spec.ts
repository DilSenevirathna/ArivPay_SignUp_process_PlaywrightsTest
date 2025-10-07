import { test, expect } from './test-setup';
import { expect as a11yExpect } from '@playwright/experimental-ct-react';

test.describe('Accessibility Tests', () => {
  test('step 1 should have proper labels and roles', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Check form accessibility
    await expect(signUpPage.tradingNameInput).toHaveAttribute('type', 'text');
    await expect(signUpPage.companyNameInput).toHaveAttribute('type', 'text');
    
    // Check that required fields are marked
    await expect(signUpPage.tradingNameInput).toHaveAttribute('required');
    
    // Check button roles
    await expect(signUpPage.continueButton).toHaveAttribute('type', 'button');
  });

  test('password visibility toggle accessibility', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete steps to reach credentials page
    await signUpPage.fillBusinessDetails(
      'Test Trading',
      'Test Company',
      'Private Limited Company',
      'Store'
    );
    await signUpPage.continueButton.click();

    await signUpPage.fillContactDetails(
      'John Director',
      'john@test.com',
      '07123456789'
    );
    await signUpPage.continueButton.click();

    await signUpPage.fillLocationDetails(
      '123 Street',
      'London',
      'SW1A 1AA'
    );
    await signUpPage.continueButton.click();

    // Check password field accessibility
    await expect(signUpPage.passwordInput).toHaveAttribute('type', 'password');
    
    // Toggle visibility
    await signUpPage.showPasswordButton.click();
    await expect(signUpPage.passwordInput).toHaveAttribute('type', 'text');
    
    // Toggle back
    await signUpPage.showPasswordButton.click();
    await expect(signUpPage.passwordInput).toHaveAttribute('type', 'password');
  });
});