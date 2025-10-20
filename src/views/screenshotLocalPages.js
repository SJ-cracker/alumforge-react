import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

// Folder where your HTML files are
const htmlFolder = path.resolve('C:/Users/sandra/Desktop/sih prototypes/alumini shi - Copy/alumni-html-server/src/views');
const outputFolder = path.resolve('C:/Users/sandra/Desktop/sih prototypes/alumini shi - Copy/alumni-html-server/screenshots');

// Create output folder if it doesn't exist
if (!fs.existsSync(outputFolder)) fs.mkdirSync(outputFolder);

// Get all .html files in the folder
const htmlFiles = fs.readdirSync(htmlFolder).filter(f => f.endsWith('.html'));

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  for (const file of htmlFiles) {
    const filePath = `file://${path.join(htmlFolder, file)}`;
    await page.goto(filePath, { waitUntil: 'networkidle0' });

    const screenshotPath = path.join(outputFolder, file.replace('.html', '.png'));
    await page.screenshot({ path: screenshotPath, fullPage: true });

    console.log(`Screenshot saved: ${screenshotPath}`);
  }

  await browser.close();
  console.log('✅ All screenshots done!');
})();
