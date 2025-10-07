import { test, expect } from './test-setup';

test.describe('Error Scenarios', () => {
  test('network failure during registration', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete steps quickly to reach registration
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

    await signUpPage.fillCredentials('testuser', 'Password123');

    // Mock network failure
    await signUpPage.page.route('**/registration', route => {
      route.abort();
    });

    await signUpPage.continueButton.click();
    await expect(signUpPage.alertMessage).toContainText(['Network error']);
  });

  test('server error during OTP verification', async ({ signUpPage }) => {
    await signUpPage.goto();
    await signUpPage.startSignUp();

    // Complete steps to reach OTP verification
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

    await signUpPage.fillCredentials('testuser', 'Password123');

    // Mock successful registration but failed OTP
    await signUpPage.page.route('**/registration', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id: '123', username: 'testuser' })
      });
    });

    await signUpPage.continueButton.click();

    // Mock OTP verification failure
    await signUpPage.page.route('**/otp-confirm', route => {
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Internal server error' })
      });
    });

    await signUpPage.fillOtp('123456');
    await signUpPage.verifyOtpButton.click();

    await expect(signUpPage.alertMessage).toContainText(['Internal server error']);
  });

  test('maximum OTP regeneration attempts', async ({ signUpPage }) => {
    // Navigate to OTP step
    // This would require completing previous steps or directly navigating
    await signUpPage.page.goto('https://arivmerchant.commercializer.global/createAccount4');

    // Try to regenerate OTP multiple times
    for (let i = 0; i < 4; i++) {
      await signUpPage.resendOtpLink.click();
    }

    await expect(signUpPage.alertMessage).toContainText(['Maximum OTP regeneration']);
  });
});