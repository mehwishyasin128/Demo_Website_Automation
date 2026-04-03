const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Selenium Training Page - Hero Section', () => {
  test('should display hero heading', async ({ seleniumTrainingPage, page }) => {
    const { hero } = seleniumTrainingPage;
    
    // Browser wait for hero section to be visible
    await page.waitForTimeout(2000);
    await expect(hero.heroHeading).toBeVisible();
    
    const headingText = await hero.getHeroHeadingText();
    expect(headingText).toBeTruthy();
    expect(headingText.length).toBeGreaterThan(0);
    expect(headingText.toLowerCase()).toContain('selenium');
    
    // Verify heading is displayed on screen
    const isVisible = await hero.heroHeading.isVisible();
    expect(isVisible).toBe(true);
  });

  test('should have Go To Registration button', async ({ seleniumTrainingPage, page }) => {
    const { hero } = seleniumTrainingPage;
    
    // Browser wait for button to be visible and enabled
    await page.waitForTimeout(2000);
    await expect(hero.goToRegistrationButton).toBeVisible();
    await expect(hero.goToRegistrationButton).toBeEnabled();
    
    // Verify button text
    const buttonText = await hero.goToRegistrationButton.textContent();
    expect(buttonText.trim().length).toBeGreaterThan(0);
    expect(buttonText.toLowerCase()).toContain('registration');
    
    // Verify button is clickable (not disabled)
    const isDisabled = await hero.goToRegistrationButton.isDisabled();
    expect(isDisabled).toBe(false);
  });

  test('should scroll to enrollment form when Go To Registration is clicked', async ({ seleniumTrainingPage, page }) => {
    const { hero, enrollmentForm } = seleniumTrainingPage;
    
    // Browser wait for button to be ready
    await page.waitForTimeout(2000);
    await expect(hero.goToRegistrationButton).toBeVisible();
    await expect(hero.goToRegistrationButton).toBeEnabled();
    
    // Click and wait for scroll
    await hero.clickGoToRegistration();
    
    // Browser wait for scroll to complete and form to be in viewport
    await page.waitForTimeout(2000);
    
    // Verify enrollment form is visible
    await expect(enrollmentForm.formContainer).toBeVisible();
    
    // Verify form is in view by checking its position
    const formBox = await enrollmentForm.formContainer.boundingBox();
    expect(formBox).not.toBeNull();
    expect(formBox.y).toBeGreaterThan(0);
    
    // Additional assertion: verify form heading is visible
    await expect(enrollmentForm.formHeading).toBeVisible();
  });
});
