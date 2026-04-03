const { BasePage } = require('./BasePage');

class HeroSection extends BasePage {
  constructor(page) {
    super(page);
    this.heroHeading = page.locator('div.enroll__heading').first();
    this.goToRegistrationButton = page.locator('a[href="#enroll-form"], a:has-text("Go To Registration")').first();
    this.studentCount = page.locator('text=5K+').first();
  }

  async getHeroHeadingText() {
    return this.getText(this.heroHeading);
  }

  async clickGoToRegistration() {
    await this.clickElement(this.goToRegistrationButton);
  }

  async isStudentCountVisible() {
    return this.studentCount.isVisible();
  }
}

module.exports = { HeroSection };
