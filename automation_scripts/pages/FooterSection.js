const { BasePage } = require('./BasePage');

class FooterSection extends BasePage {
  constructor(page) {
    super(page);
    this.footer = page.locator('footer').first();
    this.tutorialsLinks = page.locator('footer a:has-text("Tutorials")');
    this.trainingLink = page.locator('footer a:has-text("Training")').first();
    this.demoWebsiteLink = page.locator('footer a:has-text("Demo Website")').first();
    this.facebookLink = page.locator('footer a[href*="facebook"]').first();
    this.twitterLink = page.locator('footer a[href*="twitter"]').first();
    this.linkedinLink = page.locator('footer a[href*="linkedin"]').first();
    this.youtubeLink = page.locator('footer a[href*="youtube"]').first();
  }

  async isFooterVisible() {
    return this.footer.isVisible();
  }

  async scrollToFooter() {
    await this.scrollToElement(this.footer);
  }

  async getFooterText() {
    return this.getText(this.footer);
  }

  async isSocialLinkVisible(platform) {
    const links = {
      facebook: this.facebookLink,
      twitter: this.twitterLink,
      linkedin: this.linkedinLink,
      youtube: this.youtubeLink,
    };
    const link = links[platform];
    if (!link) {
      return false;
    }
    return link.isVisible();
  }
}

module.exports = { FooterSection };
