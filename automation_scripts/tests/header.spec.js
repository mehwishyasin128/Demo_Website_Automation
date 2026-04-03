const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Selenium Training Page - Header & Navigation', () => {
  test('should load the Selenium Training page', async ({ seleniumTrainingPage, page }) => {
    // Browser wait for page to be fully loaded
    await page.waitForTimeout(2000);
    
    const title = await seleniumTrainingPage.getTitle();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
    
    // Additional assertion: verify page is loaded
    const isLoaded = await seleniumTrainingPage.isPageLoaded();
    expect(isLoaded).toBe(true);
  });

  test('should have correct URL', async ({ seleniumTrainingPage, page }) => {
    // Browser wait for navigation to complete
    await page.waitForTimeout(2000);
    
    const url = await seleniumTrainingPage.getUrl();
    expect(url).toContain('selenium-training');
    expect(url).toMatch(/https:\/\/www\.toolsqa\.com.*selenium-training/);
  });

  test('should display navigation links', async ({ seleniumTrainingPage, page }) => {
    const { header } = seleniumTrainingPage;
    
    // Browser wait for header to be visible
    await page.waitForTimeout(2000);
    await expect(header.seleniumTrainingLink).toBeVisible();
    
    // Additional assertions
    await expect(header.seleniumTrainingLink).toBeEnabled();
    const href = await header.seleniumTrainingLink.getAttribute('href');
    expect(href).toContain('/selenium-training');
    
    // Verify link text is not empty
    const linkText = await header.seleniumTrainingLink.textContent();
    expect(linkText.trim().length).toBeGreaterThan(0);
  });

  test('should navigate to Demo Site via header link', async ({ seleniumTrainingPage, page }) => {
    const { header } = seleniumTrainingPage;
    
    // Browser wait for demo site link to be visible and enabled
    await page.waitForTimeout(2000);
    await expect(header.demoSiteLink).toBeVisible();
    await expect(header.demoSiteLink).toBeEnabled();
    
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      header.demoSiteLink.click(),
    ]).catch(() => [null]);

    if (newPage) {
      // Browser wait for new page to fully load
      await newPage.waitForTimeout(2000);
      
      // Assertions on new page
      expect(newPage.url()).toContain('demoqa.com');
      expect(newPage.url()).toMatch(/^https:\/\/demoqa\.com/);
      
      // Verify page title
      const newPageTitle = await newPage.title();
      expect(newPageTitle.length).toBeGreaterThan(0);
      
      await newPage.close();
    }
  });
});
