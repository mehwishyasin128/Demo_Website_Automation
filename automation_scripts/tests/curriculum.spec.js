const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Selenium Training Page - Curriculum Section', () => {
  test('should display curriculum section heading', async ({ seleniumTrainingPage, page }) => {
    const { curriculum } = seleniumTrainingPage;
    
    // Browser wait for section to load
    await page.waitForTimeout(2000);
    
    // Scroll and wait for visibility
    await curriculum.scrollToElement(curriculum.sectionHeading);
    await expect(curriculum.sectionHeading).toBeVisible();
    await expect(curriculum.sectionHeading).toBeInViewport();
    
    // Verify heading text content
    const headingText = await curriculum.sectionHeading.textContent();
    expect(headingText).toBeTruthy();
    expect(headingText.trim().length).toBeGreaterThan(0);
    expect(headingText.toLowerCase()).toContain('curriculum');
  });

  test('should display Module 1 - Java Introduction', async ({ seleniumTrainingPage, page }) => {
    const { curriculum } = seleniumTrainingPage;
    
    // Browser wait for module to load
    await page.waitForTimeout(2000);
    
    // Scroll to section and wait for visibility
    await curriculum.scrollToElement(curriculum.sectionHeading);
    await expect(curriculum.module1).toBeVisible();
    await expect(curriculum.module1).toBeInViewport();
    
    // Verify module content
    const moduleText = await curriculum.module1.textContent();
    expect(moduleText).toBeTruthy();
    expect(moduleText.toLowerCase()).toContain('java');
    
    // Verify module is displayed with proper styling
    const isVisible = await curriculum.module1.isVisible();
    expect(isVisible).toBe(true);
  });

  test('should display Module 2 - Selenium WebDriver Basics', async ({ seleniumTrainingPage, page }) => {
    const { curriculum } = seleniumTrainingPage;
    
    // Browser wait for module to load
    await page.waitForTimeout(2000);
    
    // Scroll to section and wait for visibility
    await curriculum.scrollToElement(curriculum.sectionHeading);
    await expect(curriculum.module2).toBeVisible();
    await expect(curriculum.module2).toBeInViewport();
    
    // Verify module content
    const moduleText = await curriculum.module2.textContent();
    expect(moduleText).toBeTruthy();
    expect(moduleText.toLowerCase()).toContain('selenium');
    expect(moduleText.toLowerCase()).toContain('webdriver');
    
    // Verify module is displayed
    const isVisible = await curriculum.module2.isVisible();
    expect(isVisible).toBe(true);
    
    // Verify module appears after Module 1 (DOM order check)
    const module1Box = await curriculum.module1.boundingBox();
    const module2Box = await curriculum.module2.boundingBox();
    expect(module2Box.y).toBeGreaterThan(module1Box.y);
  });
});
