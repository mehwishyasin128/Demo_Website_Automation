const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Selenium Training Page - Footer', () => {
  test('should display the footer', async ({ seleniumTrainingPage, page }) => {
    const { footer } = seleniumTrainingPage;
    
    // Browser wait for footer to load
    await page.waitForTimeout(2000);
    
    // Scroll to footer and wait for visibility
    await footer.scrollToFooter();
    await page.waitForTimeout(2000);
    await expect(footer.footer).toBeVisible();
    
    // Verify footer has content
    const footerContent = await footer.footer.textContent();
    expect(footerContent.trim().length).toBeGreaterThan(0);
  });

  test('should have social media links', async ({ seleniumTrainingPage, page }) => {
    const { footer } = seleniumTrainingPage;
    
    // Browser wait for footer to be ready
    await page.waitForTimeout(2000);
    await footer.scrollToFooter();
    await expect(footer.footer).toBeInViewport();
    
    // Wait for social links to be visible
    const hasFacebook = await footer.isSocialLinkVisible('facebook');
    const hasTwitter = await footer.isSocialLinkVisible('twitter');
    const hasLinkedin = await footer.isSocialLinkVisible('linkedin');
    const hasYoutube = await footer.isSocialLinkVisible('youtube');
    const hasInstagram = await footer.isSocialLinkVisible('instagram');

    // At least one social media link should be present
    expect(hasFacebook || hasTwitter || hasLinkedin || hasYoutube || hasInstagram).toBeTruthy();
    
    // Verify social links are clickable if they exist
    if (hasFacebook) {
      const fbLink = footer.footer.locator('a[href*="facebook"], a[title*="facebook" i], [class*="facebook"]').first();
      await expect(fbLink).toBeVisible();
      const fbHref = await fbLink.getAttribute('href');
      expect(fbHref).toBeTruthy();
    }
    
    if (hasLinkedin) {
      const liLink = footer.footer.locator('a[href*="linkedin"], a[title*="linkedin" i], [class*="linkedin"]').first();
      await expect(liLink).toBeVisible();
      const liHref = await liLink.getAttribute('href');
      expect(liHref).toBeTruthy();
    }
  });

  test('should contain footer text', async ({ seleniumTrainingPage, page }) => {
    const { footer } = seleniumTrainingPage;
    
    // Browser wait for footer to be ready
    await page.waitForTimeout(2000);
    await footer.scrollToFooter();
    
    // Get footer text
    const text = await footer.getFooterText();
    expect(text).toBeTruthy();
    expect(text.length).toBeGreaterThan(0);
    expect(text.trim()).not.toBe('');
    
    // Verify footer contains expected elements (copyright, links, etc.)
    const footerHTML = await footer.footer.innerHTML();
    expect(footerHTML.length).toBeGreaterThan(50); // Footer should have substantial content
    
    // Check for common footer elements
    const hasLinks = await footer.footer.locator('a').count() > 0;
    const hasText = await footer.footer.locator('p, span, div').count() > 0;
    expect(hasLinks || hasText).toBe(true);
  });
});
