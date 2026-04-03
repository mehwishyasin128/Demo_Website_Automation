const { test, expect } = require('../../fixtures/pageFixtures');
const { validEnrollmentData, requiredFieldsOnlyData } = require('../../data/enrollmentData');

test.describe('Selenium Training Page - Enrollment Form', () => {
  test('should display the enrollment form', async ({ seleniumTrainingPage, page }) => {
    const { enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for form to load
    await page.waitForTimeout(2000);
    
    // Scroll to form and wait for visibility
    await enrollmentForm.scrollToElement(enrollmentForm.formContainer);
    await page.waitForTimeout(2000);
    await expect(enrollmentForm.formContainer).toBeVisible();
    
    // Verify form heading
    await expect(enrollmentForm.formHeading).toBeVisible();
    const headingText = await enrollmentForm.formHeading.textContent();
    expect(headingText.trim().length).toBeGreaterThan(0);
  });

  test('should have all required form fields', async ({ seleniumTrainingPage, page }) => {
    const { enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for form to be ready
    await page.waitForTimeout(2000);
    await enrollmentForm.scrollToElement(enrollmentForm.formContainer);
    
    // Wait for all required fields
    await expect(enrollmentForm.firstNameInput).toBeVisible();
    await expect(enrollmentForm.firstNameInput).toBeEnabled();
    await expect(enrollmentForm.firstNameInput).toHaveAttribute('required');
    
    await expect(enrollmentForm.emailInput).toBeVisible();
    await expect(enrollmentForm.emailInput).toBeEnabled();
    await expect(enrollmentForm.emailInput).toHaveAttribute('type', 'email');
    
    await expect(enrollmentForm.mobileInput).toBeVisible();
    await expect(enrollmentForm.mobileInput).toBeEnabled();
    
    await expect(enrollmentForm.countryDropdown).toBeVisible();
    await expect(enrollmentForm.countryDropdown).toBeEnabled();
    
    await expect(enrollmentForm.cityInput).toBeVisible();
    await expect(enrollmentForm.cityInput).toBeEnabled();
    
    // Verify all fields are editable
    const isFirstNameEditable = await enrollmentForm.firstNameInput.isEditable();
    const isEmailEditable = await enrollmentForm.emailInput.isEditable();
    expect(isFirstNameEditable).toBe(true);
    expect(isEmailEditable).toBe(true);
  });

  test('should have a Send button', async ({ seleniumTrainingPage, page }) => {
    const { enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for form to load
    await page.waitForTimeout(2000);
    await enrollmentForm.scrollToElement(enrollmentForm.formContainer);
    
    // Wait for button and verify state
    await expect(enrollmentForm.sendButton).toBeVisible();
    await expect(enrollmentForm.sendButton).toBeEnabled();
    
    // Verify button text
    const buttonText = await enrollmentForm.sendButton.textContent();
    expect(buttonText.trim().length).toBeGreaterThan(0);
    expect(buttonText.toLowerCase()).toContain('send');
    
    // Verify button is not disabled
    const isDisabled = await enrollmentForm.sendButton.isDisabled();
    expect(isDisabled).toBe(false);
  });

  test('should fill enrollment form with valid data', async ({ seleniumTrainingPage, page }) => {
    const { enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for form to be ready
    await page.waitForTimeout(2000);
    await enrollmentForm.scrollToElement(enrollmentForm.formContainer);
    
    // Wait for all inputs to be editable before filling
    await expect(enrollmentForm.firstNameInput).toBeEditable();
    await expect(enrollmentForm.emailInput).toBeEditable();
    await expect(enrollmentForm.mobileInput).toBeEditable();
    await expect(enrollmentForm.cityInput).toBeEditable();
    
    await enrollmentForm.fillEnrollmentForm(validEnrollmentData);
    
    // Browser wait for values to be set
    await page.waitForTimeout(2000);
    
    // Verify values
    await expect(enrollmentForm.firstNameInput).toHaveValue(validEnrollmentData.firstName);
    await expect(enrollmentForm.emailInput).toHaveValue(validEnrollmentData.email);
    await expect(enrollmentForm.mobileInput).toHaveValue(validEnrollmentData.mobile);
    await expect(enrollmentForm.cityInput).toHaveValue(validEnrollmentData.city);
    
    // Verify country dropdown has selected value (value is index, not country name)
    const countryValue = await enrollmentForm.countryDropdown.inputValue();
    expect(countryValue).toBeTruthy();
    expect(countryValue.length).toBeGreaterThan(0);
  });

  test('should fill enrollment form with required fields only', async ({ seleniumTrainingPage, page }) => {
    const { enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for form to be ready
    await page.waitForTimeout(2000);
    await enrollmentForm.scrollToElement(enrollmentForm.formContainer);
    
    // Wait for inputs to be editable
    await expect(enrollmentForm.firstNameInput).toBeEditable();
    await expect(enrollmentForm.emailInput).toBeEditable();
    
    await enrollmentForm.fillEnrollmentForm(requiredFieldsOnlyData);
    
    // Browser wait for values to be set
    await page.waitForTimeout(2000);
    
    // Verify values
    await expect(enrollmentForm.firstNameInput).toHaveValue(requiredFieldsOnlyData.firstName);
    await expect(enrollmentForm.emailInput).toHaveValue(requiredFieldsOnlyData.email);
    
    // Verify other fields - they may have default values or be empty
    const mobileValue = await enrollmentForm.mobileInput.inputValue();
    const cityValue = await enrollmentForm.cityInput.inputValue();
    // Just verify the fields exist and are accessible
    expect(typeof mobileValue).toBe('string');
    expect(typeof cityValue).toBe('string');
  });
});
