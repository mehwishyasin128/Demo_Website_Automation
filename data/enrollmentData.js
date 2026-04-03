const validEnrollmentData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  mobile: '1234567890',
  country: 'India',
  city: 'Mumbai',
  message: 'I am interested in the Selenium training course.',
};

const requiredFieldsOnlyData = {
  firstName: 'Jane',
  email: 'jane@example.com',
  mobile: '9876543210',
  country: 'India',
  city: 'Delhi',
};

module.exports = { validEnrollmentData, requiredFieldsOnlyData };
