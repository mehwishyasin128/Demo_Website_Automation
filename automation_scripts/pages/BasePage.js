class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(path) {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle() {
    return this.page.title();
  }

  async getUrl() {
    return this.page.url();
  }

  async waitForElement(locator, timeout = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async scrollToElement(locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async clickElement(locator) {
    await this.waitForElement(locator);
    await locator.click();
  }

  async getText(locator) {
    await this.waitForElement(locator);
    return (await locator.textContent()) ?? '';
  }
}

module.exports = { BasePage };
