const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log(`[Browser Error]: ${msg.text()}`);
    }
  });

  page.on('pageerror', error => {
    console.log(`[Page Error]: ${error.stack}`);
  });

  const url = `http://localhost:3000/womens-health`;
  console.log(`Checking ${url}...`);
  await page.goto(url, { waitUntil: 'networkidle' });

  await browser.close();
})();
