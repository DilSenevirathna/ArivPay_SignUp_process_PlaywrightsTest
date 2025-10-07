export const testData = {
  valid: {
    business: {
      tradingName: 'Premium Retail Store',
      companyName: 'Premium Retail Limited',
      businessType: 'Private Limited Company',
      natureOfBusiness: 'Store'
    },
    contact: {
      name: 'John Alexander Director',
      email: 'john.director@premiumretail.com',
      phone: '07123456789',
      niNumber: 'AB123456C'
    },
    location: {
      address: '123 Oxford Street',
      city: 'London',
      postalCode: 'W1D 2HG'
    },
    credentials: {
      username: 'premiumretail2024',
      password: 'SecurePass123!'
    },
    bank: {
      bankName: 'HSBC UK',
      accountNumber: '12345678',
      sortCode: '401234'
    }
  },
  invalid: {
    email: 'invalid-email',
    phone: '123',
    shortUsername: 'ab',
    mismatchedPassword: 'DifferentPassword123',
    invalidPostalCode: 'INVALID!@#',
    shortAccountNumber: '123',
    shortSortCode: '12'
  }
};