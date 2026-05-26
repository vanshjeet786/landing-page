const { chromium } = require('playwright');

const routes = [
  '/',
  '/sports-injury',
  '/back-spine',
  '/womens-health',
  '/knee-pain',
  '/booking/flow',
  '/booking/intake',
  '/booking/modal'
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let totalErrors = 0;

  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log(`[Browser Error]: ${msg.text()}`);
      totalErrors++;
    }
  });

  page.on('pageerror', error => {
    console.log(`[Page Error]: ${error.message}`);
    totalErrors++;
  });

  for (const route of routes) {
    const url = `http://localhost:3000${route}`;
    console.log(`Checking ${url}...`);
    try {
      const response = await page.goto(url, { waitUntil: 'networkidle' });
      if (!response.ok()) {
        console.log(`[HTTP Error]: ${response.status()} ${response.statusText()} on ${url}`);
        totalErrors++;
      }
    } catch (error) {
      console.log(`[Navigation Error]: ${error.message} on ${url}`);
      totalErrors++;
    }
  }

  await browser.close();

  if (totalErrors > 0) {
    console.log(`\nFound ${totalErrors} errors during inspection.`);
  } else {
    console.log('\nAll pages inspected successfully. No console errors found.');
  }
})();
