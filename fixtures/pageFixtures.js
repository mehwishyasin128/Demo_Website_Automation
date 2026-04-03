const { test: base } = require('@playwright/test');
const { SeleniumTrainingPage } = require('../automation_scripts/pages');

const test = base.extend({
  seleniumTrainingPage: async ({ page }, use) => {
    const seleniumTrainingPage = new SeleniumTrainingPage(page);
    await seleniumTrainingPage.navigate();
    await use(seleniumTrainingPage);
  },
});

const { expect } = require('@playwright/test');

module.exports = { test, expect };
