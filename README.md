# ArivPay Signup Tests

[![Playwright](https://img.shields.io/badge/Playwright-1.56.0-blue.svg)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Playwright-based end-to-end tests for the ArivPay merchant signup process. This project automates testing of the complete signup flow, form validations, accessibility features, error scenarios, and navigation across multiple browsers and devices.

## Features

- **Complete Signup Flow Testing**: Automated tests for the multi-step signup process including business details, contact information, location, and credentials
- **Form Validation**: Comprehensive validation tests for required fields, email formats, phone numbers, postal codes, and business types
- **Accessibility Testing**: Ensures proper labels, roles, and accessibility compliance
- **Error Scenario Handling**: Tests for OTP verification failures, registration errors, and edge cases
- **Cross-Browser Support**: Tests run on Chromium, Firefox, WebKit, and mobile browsers (Chrome and Safari)
- **Page Object Model**: Maintainable test structure using Page Object pattern
- **Parallel Execution**: Configured for parallel test execution with proper CI/CD integration
- **Detailed Reporting**: HTML reports with screenshots and traces for failed tests

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/arivpay-signup-tests.git
   cd arivpay-signup-tests
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npm run playwright:install
   ```

## Usage

### Running Tests

Run all tests:
```bash
npm test
```

Run specific test suites:
```bash
npm run test:signup        # Signup flow tests
npm run test:validation    # Form validation tests
npm run test:navigation    # Navigation tests
npm run test:errors        # Error scenario tests
npm run test:accessibility # Accessibility tests
```

Run tests in specific browsers:
```bash
npm run test:chrome        # Chromium only
npm run test:mobile        # Mobile Chrome only
```

Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

Debug tests:
```bash
npm run test:debug
```

### Viewing Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

## Project Structure

```
arivpay-signup-tests/
├── tests/
│   ├── accessibility-tests.spec.ts    # Accessibility compliance tests
│   ├── error-scenarios.spec.ts        # Error handling and edge cases
│   ├── navigation-tests.spec.ts       # Navigation and routing tests
│   ├── signup-flow.spec.ts           # Main signup flow tests
│   ├── validation-tests.spec.ts      # Form validation tests
│   ├── test-setup.ts                 # Test configuration and fixtures
│   └── pages/
│       └── signup-page.ts            # Page Object for signup page
├── test-data/                        # Test data files (PDFs, etc.)
├── test-results/                     # Test execution results and screenshots
├── playwright-report/                # HTML test reports
├── playwright.config.ts              # Playwright configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies and scripts
└── README.md                         # This file
```

## Configuration

The project is configured to test against the ArivPay staging environment at `https://arivmerchant.commercializer.global`.

Key configuration options in `playwright.config.ts`:
- **Parallel Execution**: Tests run in parallel for faster execution
- **Retries**: Automatic retries on CI (2 retries) and no retries locally
- **Screenshots**: Captured only on test failures
- **Traces**: Collected on first retry for debugging
- **Projects**: Multiple browser configurations including mobile emulation

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Tests

1. Create test files in the `tests/` directory following the naming convention `*-tests.spec.ts`
2. Use the Page Object Model by extending the existing `SignUpPage` class or creating new page objects in `tests/pages/`
3. Add appropriate test data to `test-data/` if needed
4. Update this README if adding new test categories

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For questions or issues, please open an issue on GitHub or contact the development team.
