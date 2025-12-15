import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';

// Helper function to get all service pages
function getAllServicePages() {
  const pagesDir = path.join(process.cwd(), '..', 'pages');
  const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.json'));

  return files.map(file => {
    const slug = file.replace('.json', '');
    return `/${slug}`;
  });
}

// Helper function to get sample URLs for testing
function getSampleUrls() {
  const allUrls = getAllServicePages();
  const staticUrls = [
    '/',
    '/dienstleistungen',
    '/notdienst',
    '/impressum',
    '/datenschutz',
    '/agb',
    '/kontakt'
  ];

  // Get a random sample of 10 service pages
  const sampleServiceUrls = allUrls
    .filter(url => !url.includes('notdienst')) // Exclude emergency pages for general testing
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  return [...staticUrls, ...sampleServiceUrls];
}

test.describe('Handa Elektrotechnik Website Validation', () => {
  test.beforeAll(async () => {
    // Wait for server to be ready
    let retries = 30;
    while (retries > 0) {
      try {
        const response = await fetch(BASE_URL);
        if (response.ok) break;
      } catch (error) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        retries--;
      }
    }
    if (retries === 0) {
      throw new Error('Server did not start within 30 seconds');
    }
  });

  test('Homepage loads and displays content correctly', async ({ page }) => {
    const consoleLogs = [];
    const consoleErrors = [];

    // Capture console messages
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
      consoleLogs.push(`${msg.type()}: ${msg.text()}`);
    });

    // Visit homepage
    const response = await page.goto(BASE_URL);
    expect(response?.status()).toBe(200);

    // Check for console errors
    expect(consoleErrors).toHaveLength(0);

    // Verify page title contains business name and location
    await expect(page).toHaveTitle(/Handa Elektrotechnik.*Hamburg/);

    // Verify meta description exists
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDesc).toBeTruthy();
    expect(metaDesc!.length).toBeGreaterThan(50);

    // Check for key elements
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Handa Elektrotechnik')).toBeVisible();

    // Check for contact information
    await expect(page.locator('a[href*="tel:"]')).toBeVisible();

    // Check for service overview section
    await expect(page.locator('text=Dienstleistung')).toBeVisible();

    console.log('✅ Homepage loaded successfully');
  });

  test('Service overview page loads correctly', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/dienstleistungen`);
    expect(response?.status()).toBe(200);

    // Check for service listings
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Elektriker')).toBeVisible();

    // Verify multiple services are displayed
    const serviceCards = page.locator('a[href*="/"]');
    const serviceCount = await serviceCards.count();
    expect(serviceCount).toBeGreaterThan(5);

    console.log('✅ Service overview page loaded successfully');
  });

  test('Emergency service page loads correctly', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/notdienst`);
    expect(response?.status()).toBe(200);

    // Check for emergency service information
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Notdienst')).toBeVisible();

    // Check for emergency phone number
    await expect(page.locator('a[href*="tel:"]')).toBeVisible();

    // Check for 24/7 availability mention
    await expect(page.locator('text=24')).toBeVisible();

    console.log('✅ Emergency service page loaded successfully');
  });

  test('Legal pages load correctly', async ({ page }) => {
    const legalPages = ['/impressum', '/datenschutz', '/agb'];
    const errors = [];

    for (const pagePath of legalPages) {
      try {
        const response = await page.goto(`${BASE_URL}${pagePath}`);
        expect(response?.status()).toBe(200);

        // Check for content
        await expect(page.locator('h1')).toBeVisible();

        // Check for business information on impressum
        if (pagePath === '/impressum') {
          await expect(page.locator('text=Handa')).toBeVisible();
        }
      } catch (error) {
        errors.push(`Error on ${pagePath}: ${error}`);
      }
    }

    expect(errors).toHaveLength(0);
    console.log('✅ All legal pages loaded successfully');
  });

  test('Contact page loads correctly', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/kontakt`);
    expect(response?.status()).toBe(200);

    // Check for contact form or contact information
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Kontakt')).toBeVisible();

    // Check for contact details
    await expect(page.locator('a[href*="tel:"]')).toBeVisible();
    await expect(page.locator('a[href*="mailto:"]')).toBeVisible();

    console.log('✅ Contact page loaded successfully');
  });

  test('Sample service+location pages load without errors', async ({ page }) => {
    const sampleUrls = getSampleUrls().filter(url => url !== '/' && !url.startsWith('/not'));
    const errors = [];
    const consoleErrors = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(`${msg.location().url}: ${msg.text()}`);
      }
    });

    console.log(`Testing ${sampleUrls.length} service pages...`);

    for (const url of sampleUrls.slice(0, 10)) {
      try {
        const response = await page.goto(`${BASE_URL}${url}`, { timeout: 10000 });

        // Check for 404
        if (response?.status() === 404) {
          errors.push(`404 ERROR: ${url}`);
          continue;
        }

        // Check for 500 errors
        if (response && response.status() >= 500) {
          errors.push(`SERVER ERROR ${response.status()}: ${url}`);
          continue;
        }

        // Verify page has title
        const title = await page.title();
        if (!title || title.includes('404')) {
          errors.push(`MISSING/BAD TITLE: ${url}`);
        }

        // Verify meta description
        const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
        if (!metaDesc || metaDesc.length < 50) {
          errors.push(`MISSING/SHORT META DESCRIPTION: ${url}`);
        }

        // Check for service and location in content
        const content = await page.textContent('body');
        if (!content || content.length < 100) {
          errors.push(`MISSING CONTENT: ${url}`);
        }

        // Check for Hamburg/SEO keywords
        const hasHamburg = content?.toLowerCase().includes('hamburg');
        const hasLocation = content?.toLowerCase().includes('elektriker');
        if (!hasHamburg || !hasLocation) {
          errors.push(`MISSING SEO KEYWORDS: ${url}`);
        }

        // Check for contact CTA
        const hasContactCTA = await page.locator('a[href*="tel:"]').isVisible();
        if (!hasContactCTA) {
          errors.push(`MISSING CONTACT CTA: ${url}`);
        }

      } catch (error) {
        errors.push(`EXCEPTION on ${url}: ${error}`);
      }
    }

    // Report results
    if (errors.length > 0) {
      console.log(`❌ Found ${errors.length} errors in service pages:`);
      errors.forEach(err => console.log(`  - ${err}`));
    } else {
      console.log(`✅ All ${sampleUrls.slice(0, 10).length} tested service pages loaded successfully`);
    }

    expect(errors).toHaveLength(0);
    expect(consoleErrors).toHaveLength(0);
  });

  test('Navigation links work correctly', async ({ page }) => {
    await page.goto(BASE_URL);

    // Test main navigation
    const navLinks = page.locator('nav a, header a');
    const navCount = await navLinks.count();

    expect(navCount).toBeGreaterThan(0);

    // Test a few navigation links
    const linksToTest = ['Dienstleistung', 'Notdienst', 'Kontakt'];

    for (const linkText of linksToTest) {
      const link = page.locator(`nav a, header a`).filter({ hasText: linkText }).first();
      if (await link.isVisible()) {
        await link.click();
        await page.waitForLoadState('networkidle');

        // Verify page loaded successfully
        const currentUrl = page.url();
        expect(currentUrl).not.toBe(BASE_URL);
        expect(currentUrl).toContain(BASE_URL);

        // Go back to homepage
        await page.goto(BASE_URL);
      }
    }

    console.log('✅ Navigation links working correctly');
  });

  test('Mobile responsiveness test', async ({ page }) => {
    // Test on mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(BASE_URL);

    // Check content is visible on mobile
    await expect(page.locator('h1')).toBeVisible();

    // Check mobile menu exists
    const mobileMenu = page.locator('button[aria-label*="menu"], .mobile-menu, .hamburger');
    const hasMobileMenu = await mobileMenu.count() > 0;

    if (hasMobileMenu) {
      console.log('✅ Mobile menu found');
    }

    // Check click-to-call is prominent on mobile
    const callButton = page.locator('a[href*="tel:"]');
    await expect(callButton).toBeVisible();

    console.log('✅ Site is mobile responsive');
  });

  test('SEO meta tags validation', async ({ page }) => {
    const errors = [];

    const testUrls = [
      '/',
      '/dienstleistungen',
      '/notdienst',
      ...getSampleUrls().filter(url => url !== '/' && !url.startsWith('/not')).slice(0, 5)
    ];

    for (const url of testUrls) {
      await page.goto(`${BASE_URL}${url}`);

      // Check title
      const title = await page.title();
      if (!title || title.length < 20) {
        errors.push(`SHORT TITLE on ${url}: "${title}"`);
      }

      // Check meta description
      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      if (!metaDesc || metaDesc.length < 50) {
        errors.push(`SHORT META DESC on ${url}`);
      }

      // Check for German content indicator
      const content = await page.textContent('body');
      const hasGermanWords = /(und|der|die|das|für|mit|Ihr|Ihre)/.test(content || '');
      if (!hasGermanWords) {
        errors.push(`NO GERMAN CONTENT on ${url}`);
      }

      // Check for canonical URL
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      if (!canonical) {
        errors.push(`MISSING CANONICAL on ${url}`);
      }
    }

    if (errors.length > 0) {
      console.log(`❌ Found ${errors.length} SEO errors:`);
      errors.forEach(err => console.log(`  - ${err}`));
    } else {
      console.log(`✅ All tested pages have proper SEO meta tags`);
    }

    expect(errors).toHaveLength(0);
  });

  test('Emergency service pages validation', async ({ page }) => {
    // Test a few emergency service pages
    const emergencyPages = [
      '/notdienst-elektriker-hamburg-altstadt',
      '/notdienst-elektriker-hamburg-eppendorf',
      '/notdienst-elektriker-hamburg-winterhude'
    ];

    for (const pagePath of emergencyPages) {
      const response = await page.goto(`${BASE_URL}${pagePath}`);
      expect(response?.status()).toBe(200);

      // Check for emergency-specific content
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('text=Notdienst|Notfall')).toBeVisible();

      // Check for emergency phone number
      await expect(page.locator('a[href*="tel:"]')).toBeVisible();

      // Check for 24/7 availability
      const content = await page.textContent('body');
      expect(content).toMatch(/24|sofort|urgent|emergency/i);
    }

    console.log('✅ Emergency service pages working correctly');
  });

  test('Performance and image loading', async ({ page }) => {
    const pageUrls = getSampleUrls().slice(0, 5);
    const loadTimes = [];
    const imageErrors = [];

    for (const url of pageUrls) {
      const startTime = Date.now();
      await page.goto(`${BASE_URL}${url}`);
      const loadTime = Date.now() - startTime;
      loadTimes.push(loadTime);

      // Check for broken images
      const images = page.locator('img');
      const imageCount = await images.count();

      for (let i = 0; i < imageCount; i++) {
        const img = images.nth(i);
        const src = await img.getAttribute('src');

        if (src) {
          const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
          if (naturalWidth === 0) {
            imageErrors.push(`Broken image on ${url}: ${src}`);
          }
        }
      }
    }

    const avgLoadTime = loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length;

    console.log(`✅ Average page load time: ${avgLoadTime}ms`);

    if (imageErrors.length > 0) {
      console.log(`❌ Found ${imageErrors.length} image errors:`);
      imageErrors.forEach(err => console.log(`  - ${err}`));
    }

    expect(avgLoadTime).toBeLessThan(5000); // Pages should load within 5 seconds
    expect(imageErrors).toHaveLength(0);
  });
});