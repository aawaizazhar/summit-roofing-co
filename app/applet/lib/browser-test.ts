import { chromium } from 'playwright';

async function runBrowserTest() {
  console.log('Launching browser for mobile viewport validation...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
  });
  const page = await context.newPage();

  const routes = ['/', '/services', '/projects'];

  try {
    for (const route of routes) {
      const url = `http://localhost:3000${route}`;
      console.log(`\nNavigating to ${url}...`);
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(500);

      // Verify Index button is visible on mobile viewport
      const indexBtn = page.locator('#indexBtn');
      await indexBtn.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`[PASS] Index button is visible on mobile viewport for route: ${route}`);

      // Click the Index button
      await indexBtn.click();
      console.log(`Clicked Index button on route: ${route}`);

      // Verify the sidebar overlay (.index-overlay.open) opens
      const overlay = page.locator('#indexOverlay');
      await overlay.waitFor({ state: 'visible', timeout: 5000 });
      
      const isOpen = await overlay.evaluate((el) => el.classList.contains('open'));
      if (!isOpen) {
        throw new Error(`Sidebar did not open (missing 'open' class) on route: ${route}`);
      }
      console.log(`[PASS] Sidebar successfully opened on route: ${route}`);

      // Click a link inside the sidebar or close button
      const firstLink = overlay.locator('.index-link').first();
      await firstLink.click();
      console.log(`Clicked first index link on route: ${route}`);

      // Wait a moment for navigation or scroll
      await page.waitForTimeout(500);
      console.log(`[PASS] Sidebar link interaction succeeded on route: ${route}`);
    }

    console.log('\n========================================');
    console.log('ALL MOBILE BROWSER ROUTE TESTS PASSED!');
    console.log('========================================\n');
  } catch (err) {
    console.error('\n[FAIL] Browser test failed:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runBrowserTest();
