import fs from "fs";
import path from "path";
import { ReportEvents } from "@wdio/html-reporter";

const reportEvents = new ReportEvents();

export async function takeScreenshot(name) {
    const screenshotDir = "./reports/html-reports/screenshots";

    // Create screenshot directory if it doesn't exist
    fs.mkdirSync(screenshotDir, { recursive: true });

    const filePath = path.join(
        screenshotDir,
        `${name}-${Date.now()}.png`
    );

    // Capture screenshot
    await browser.saveScreenshot(filePath);

    // Attach screenshot to HTML report
    reportEvents.logMessage(`Screenshot: ${name}`);
    reportEvents.logScreenshot(filePath);

    console.log(`Screenshot saved: ${filePath}`);
}