import path from 'node:path';
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4200/';
const outputPath = path.resolve(process.cwd(), process.argv[3] ?? 'screenshot1.png');

const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({
    viewport: {
      width: 1800,
      height: 1200,
    },
  });

  await page.goto(url, { waitUntil: 'networkidle' });

  const keyboard = page.locator('app-keyboard').first();
  await keyboard.waitFor({ state: 'visible' });
  await page.evaluate(() => document.fonts?.ready);
  await keyboard.screenshot({ path: outputPath });

  console.log(`Saved ${outputPath}`);
} finally {
  await browser.close();
}
