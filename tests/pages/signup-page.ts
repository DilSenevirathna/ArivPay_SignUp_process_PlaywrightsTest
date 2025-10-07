import { Page, Locator } from '@playwright/test';

export class SignUpPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigation
  get createAccountLink() { return this.page.getByRole('link', { name: 'CREATE AN ACCOUNT' }); }
  get continueButton() { return this.page.getByRole('button', { name: 'Continue' }); }
  get backButton() { return this.page.getByRole('button', { name: 'Back' }); }
  get submitButton() { return this.page.getByRole('button', { name: 'Submit' }); }
  get loginLink() { return this.page.getByRole('link', { name: 'Login' }); }

  // Step 1 - Business Details
  get tradingNameInput() { return this.page.locator('input[placeholder="Name of Your Business"]'); }
  get companyNameInput() { return this.page.locator('input[placeholder="Enter Registered Company Name"]'); }
  get businessTypeSelect() { return this.page.locator('select').first(); }
  get natureOfBusinessSelect() { return this.page.locator('select').nth(1); }

  // Step 2 - Contact Details
  get directorNameInput() { return this.page.locator('input[placeholder="Name of the Director"]'); }
  get emailInput() { return this.page.locator('input[placeholder="Director email"]'); }
  get phoneNumberInput() { return this.page.locator('input[placeholder="Director Contact number"]'); }
  get niNumberInput() { return this.page.locator('input[placeholder="Director\'s NI number"]'); }

  // Step 3 - Location Details
  get addressInput() { return this.page.locator('input[placeholder="Address of your business"]'); }
  get cityInput() { return this.page.locator('input[placeholder="City your business is located at"]'); }
  get postalCodeInput() { return this.page.locator('input[placeholder="Postal Code of Your City"]'); }
  get countrySelect() { return this.page.locator('select').nth(0); }
  get currencySelect() { return this.page.locator('select').nth(1); }

  // Step 4 - Credentials
  get usernameInput() { return this.page.locator('input[placeholder="Your Username"]'); }
  get passwordInput() { return this.page.locator('input[placeholder="Enter Password"]'); }
  get confirmPasswordInput() { return this.page.locator('input[placeholder="Re Enter Password"]'); }

  // Alerts and Errors
  get alertMessage() { return this.page.locator('[role="alert"]'); }
  get errorMessages() { return this.page.locator('.text-red-500'); }

  async goto() {
    await this.page.goto('https://arivmerchant.commercializer.global/');
  }

  async startSignUp() {
    await this.createAccountLink.click();
  }

  async fillBusinessDetails(tradingName: string, companyName: string, businessType: string, natureOfBusiness: string) {
    await this.tradingNameInput.fill(tradingName);
    await this.companyNameInput.fill(companyName);
    await this.businessTypeSelect.selectOption(businessType);
    await this.natureOfBusinessSelect.selectOption(natureOfBusiness);
  }

  async fillContactDetails(name: string, email: string, phone: string, niNumber?: string) {
    await this.directorNameInput.fill(name);
    await this.emailInput.fill(email);
    await this.phoneNumberInput.fill(phone);
    if (niNumber) {
      await this.niNumberInput.fill(niNumber);
    }
  }

  async fillLocationDetails(address: string, city: string, postalCode: string) {
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.postalCodeInput.fill(postalCode);
  }

  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
  }
}