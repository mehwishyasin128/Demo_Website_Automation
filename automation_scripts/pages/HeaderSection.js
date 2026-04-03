const { BasePage } = require('./BasePage');

class HeaderSection extends BasePage {
  constructor(page) {
    super(page);
    this.logo = page.locator('.navbar-brand, header .logo').first();
    this.homeLink = page.locator('a[href="/"]').first();
    this.seleniumTrainingLink = page.locator('a:has-text("Selenium Training")').first();
    this.demoSiteLink = page.locator('a[href*="demoqa.com"]').first();
    this.aboutLink = page.locator('a[href*="/about"]').first();
  }

  async clickHome() {
    await this.clickElement(this.homeLink);
  }

  async clickSeleniumTraining() {
    await this.clickElement(this.seleniumTrainingLink);
  }

  async clickDemoSite() {
    await this.clickElement(this.demoSiteLink);
  }

  async clickAbout() {
    await this.clickElement(this.aboutLink);
  }

  async isLogoVisible() {
    return this.logo.isVisible();
  }
}

module.exports = { HeaderSection };
