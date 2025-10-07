import { test, expect } from './test-setup';

test.describe('Complete Sign Up Flow', () => {
  test('successful complete sign up flow', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Step 1: Business Details
    await signUpPage.fillBusinessDetails(
      'Test Trading Ltd',
      'Test Company Limited',
      'Private Limited Company',
      'Store'
    );
    await signUpPage.continueButton.click();
    await expect(signUpPage.page).toHaveURL(/.*createAccount1/);

    // Step 2: Contact Details
    await signUpPage.fillContactDetails(
      'John Director',
      'john.director@test.com',
      '07123456789',
      'AB123456C'
    );
    await signUpPage.continueButton.click();
    await expect(signUpPage.page).toHaveURL(/.*createAccount2/);

    // Step 3: Location Details
    await signUpPage.fillLocationDetails(
      '123 Business Street',
      'London',
      'SW1A 1AA'
    );
    await signUpPage.continueButton.click();
    await expect(signUpPage.page).toHaveURL(/.*createAccount3/);
  });

  test('step 1 validation - empty fields', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Try to continue without filling any fields
    await signUpPage.continueButton.click();

    // Should show validation errors and stay on same page
    await expect(signUpPage.page).toHaveURL(/.*createAccount$/);
    await expect(signUpPage.errorMessages.first()).toBeVisible();
  });
});