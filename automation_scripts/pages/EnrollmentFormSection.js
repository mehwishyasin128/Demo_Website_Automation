const { BasePage } = require('./BasePage');

class EnrollmentFormSection extends BasePage {
  constructor(page) {
    super(page);
    this.formContainer = page.locator('#enroll-form, form').first();
    this.formHeading = page.locator('h1, h2, h3, .heading, [class*="heading"]').first();
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.emailInput = page.locator('#email');
    this.mobileInput = page.locator('#mobile');
    this.countryDropdown = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.messageTextarea = page.locator('#message');
    this.captchaInput = page.locator('#code');
    this.sendButton = page.locator('button.btn-primary');
  }

  async fillFirstName(name) {
    await this.firstNameInput.fill(name);
  }

  async fillLastName(name) {
    await this.lastNameInput.fill(name);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillMobile(mobile) {
    await this.mobileInput.fill(mobile);
  }

  async selectCountry(country) {
    await this.countryDropdown.selectOption({ label: country });
  }

  async fillCity(city) {
    await this.cityInput.fill(city);
  }

  async fillMessage(message) {
    await this.messageTextarea.fill(message);
  }

  async fillEnrollmentForm(data) {
    await this.scrollToElement(this.formContainer);
    await this.fillFirstName(data.firstName);
    if (data.lastName) {
      await this.fillLastName(data.lastName);
    }
    await this.fillEmail(data.email);
    await this.fillMobile(data.mobile);
    await this.selectCountry(data.country);
    await this.fillCity(data.city);
    if (data.message) {
      await this.fillMessage(data.message);
    }
  }

  async isFormVisible() {
    return this.formContainer.isVisible();
  }

  async isFirstNameRequired() {
    const required = await this.firstNameInput.getAttribute('required');
    return required !== null;
  }

  async isEmailRequired() {
    const required = await this.emailInput.getAttribute('required');
    return required !== null;
  }
}

module.exports = { EnrollmentFormSection };
