import { test as baseTest } from '@playwright/test';
import { SignUpPage } from './pages/signup-page';

export const test = baseTest.extend<{
  signUpPage: SignUpPage;
}>({
  signUpPage: async ({ page }, use) => {
    const signUpPage = new SignUpPage(page);
    await use(signUpPage);
  },
});

export { expect } from '@playwright/test';