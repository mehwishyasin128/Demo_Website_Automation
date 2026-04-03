const { BasePage } = require('./BasePage');

class CurriculumSection extends BasePage {
  constructor(page) {
    super(page);
    this.sectionHeading = page.locator('text=Selenium Certification – Curriculum').first();
    this.curriculumItems = page.locator('.curriculum-section li, .accordion-item, [class*="curriculum"] li');
    this.module1 = page.locator('text=Java Introduction').first();
    this.module2 = page.locator('text=Selenium WebDriver - Basics').first();
    this.module3 = page.locator('text=Selenium WebDriver - Intermediate').first();
    this.module4 = page.locator('text=Selenium & Java Advance').first();
    this.module5 = page.locator('text=TestNG Framework').first();
    this.module6 = page.locator('text=Java OOPs Concepts').first();
    this.module7 = page.locator('text=POM, Data Driven').first();
    this.module8 = page.locator('text=Logging, Reporting').first();
  }

  async isCurriculumSectionVisible() {
    return this.sectionHeading.isVisible();
  }

  async getCurriculumItemCount() {
    return this.curriculumItems.count();
  }

  async isModuleVisible(moduleLocator) {
    await this.scrollToElement(this.sectionHeading);
    return moduleLocator.isVisible();
  }

  async getCurriculumHeadingText() {
    return this.getText(this.sectionHeading);
  }
}

module.exports = { CurriculumSection };
