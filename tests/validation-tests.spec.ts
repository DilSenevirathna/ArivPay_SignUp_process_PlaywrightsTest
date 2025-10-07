import { test, expect } from './test-setup';

test.describe('Form Validations', () => {
  test('step 1 validation - empty fields', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Try to continue without filling any fields
    await signUpPage.continueButton.click();

    // Should show validation errors and stay on same page
    await expect(signUpPage.page).toHaveURL(/.*createAccount$/);
    await expect(signUpPage.errorMessages.first()).toBeVisible();
  });

  test('step 1 validation - invalid business type', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    await signUpPage.fillBusinessDetails(
      'Test Trading',
      'Test Company',
      '', // Empty business type
      'Store'
    );
    await signUpPage.continueButton.click();

    await expect(signUpPage.errorMessages).toContainText(['Business Type']);
  });

  test('step 2 validation - invalid email and phone', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete step 1 first
    await signUpPage.fillBusinessDetails(
      'Test Trading',
      'Test Company',
      'Private Limited Company',
      'Store'
    );
    await signUpPage.continueButton.click();

    // Step 2 with invalid data
    await signUpPage.fillContactDetails(
      'John Director',
      'invalid-email',
      '123', // Invalid phone
      'INVALID-NI'
    );
    await signUpPage.continueButton.click();

    await expect(signUpPage.alertMessage).toBeVisible();
    await expect(signUpPage.alertMessage).toContainText(['email', 'phone']);
  });

  test('step 3 validation - invalid postal code', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete previous steps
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

    // Step 3 with invalid postal code
    await signUpPage.fillLocationDetails(
      '123 Street',
      'London',
      'INVALID_POSTAL!' // Invalid characters
    );
    await signUpPage.continueButton.click();

    await expect(signUpPage.alertMessage).toContainText(['Postal Code']);
  });

  test('step 4 validation - password mismatch', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete previous steps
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

    // Step 4 with mismatched passwords
    await signUpPage.usernameInput.fill('testuser');
    await signUpPage.passwordInput.fill('Password123');
    await signUpPage.confirmPasswordInput.fill('DifferentPassword');
    await signUpPage.continueButton.click();

    await expect(signUpPage.errorMessages).toContainText(['Passwords do not match']);
  });

  test('step 4 validation - username already exists', async ({ signUpPage }) => {
    // This test would mock the API response for existing username
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete previous steps quickly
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

    // Use existing username
    await signUpPage.fillCredentials('existinguser', 'Password123');
    
    // Mock the API response to return 400 with username exists error
    await signUpPage.page.route('**/registration', route => {
      route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Username already exists' })
      });
    });

    await signUpPage.continueButton.click();
    await expect(signUpPage.errorMessages).toContainText(['Username already exists']);
  });
});