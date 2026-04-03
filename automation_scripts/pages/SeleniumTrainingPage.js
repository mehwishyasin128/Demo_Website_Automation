const { BasePage } = require('./BasePage');
const { HeaderSection } = require('./HeaderSection');
const { HeroSection } = require('./HeroSection');
const { EnrollmentFormSection } = require('./EnrollmentFormSection');
const { CurriculumSection } = require('./CurriculumSection');
const { FooterSection } = require('./FooterSection');

class SeleniumTrainingPage extends BasePage {
  constructor(page) {
    super(page);
    this.header = new HeaderSection(page);
    this.hero = new HeroSection(page);
    this.enrollmentForm = new EnrollmentFormSection(page);
    this.curriculum = new CurriculumSection(page);
    this.footer = new FooterSection(page);
  }

  async navigate() {
    await this.navigateTo('/selenium-training/');
  }

  async isPageLoaded() {
    const title = await this.getTitle();
    return title.length > 0;
  }
}

module.exports = { SeleniumTrainingPage };
