import { Browser, Page, BrowserContext } from '@playwright/test';
import { chromium } from '@playwright/test';
import { Logger } from './logger';
import { AllureReporter } from './allure-reporter';
import * as fs from 'fs';
import * as path from 'path';

export class PlaywrightWorld {
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;
  scenario: any = null;

  async launchBrowser() {
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.context?.close();
    await this.browser?.close();
  }

  async navigateTo(url: string) {
    if (!this.page) throw new Error('Page not initialized');
    const scenarioName = this.scenario?.name || 'unknown';
    Logger.info(`Navigating to: ${url}`, scenarioName);
    await this.page.goto(url);
    const title = await this.page.title();
    Logger.logPageState(this.page.url(), title, scenarioName);
  }

  async getPageTitle(): Promise<string> {
    if (!this.page) throw new Error('Page not initialized');
    return await this.page.title();
  }

  async clickLink(linkName: string) {
    if (!this.page) throw new Error('Page not initialized');
    const scenarioName = this.scenario?.name || 'unknown';
    Logger.logElementAction('click', `link[${linkName}]`, scenarioName);
    await this.page.getByRole('link', { name: linkName }).click();
  }

  async isHeadingVisible(heading: string): Promise<boolean> {
    if (!this.page) throw new Error('Page not initialized');
    const scenarioName = this.scenario?.name || 'unknown';
    const headingElement = this.page.getByRole('heading', { name: heading });
    const isVisible = await headingElement.isVisible();
    const status = isVisible ? 'FOUND' : 'NOT FOUND';
    Logger.info(`Heading "${heading}" ${status}`, scenarioName);
    return isVisible;
  }

  /**
   * Take screenshot and attach to report
   */
  async takeScreenshot(screenshotName: string) {
    if (!this.page) throw new Error('Page not initialized');
    const scenarioName = this.scenario?.name || 'unknown';
    
    try {
      const screenshotDir = './screenshots';
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotPath = path.join(screenshotDir, `${screenshotName}_${timestamp}.png`);
      
      await this.page.screenshot({ path: screenshotPath, fullPage: true });
      Logger.info(`Screenshot taken: ${screenshotPath}`, scenarioName);
      AllureReporter.attachScreenshot(screenshotPath, scenarioName);
      
      return screenshotPath;
    } catch (error) {
      Logger.error('Failed to take screenshot', error as Error, scenarioName);
      throw error;
    }
  }

  /**
   * Log a custom message to the report
   */
  logMessage(message: string, level: 'info' | 'warn' | 'error' = 'info') {
    const scenarioName = this.scenario?.name || 'unknown';
    switch (level) {
      case 'info':
        Logger.info(message, scenarioName);
        break;
      case 'warn':
        Logger.warn(message, scenarioName);
        break;
      case 'error':
        Logger.error(message, undefined, scenarioName);
        break;
    }
  }

  /**
   * Wait for element and log
   */
  async waitForElement(selector: string, timeout: number = 5000) {
    if (!this.page) throw new Error('Page not initialized');
    const scenarioName = this.scenario?.name || 'unknown';
    
    try {
      Logger.info(`Waiting for element: ${selector}`, scenarioName);
      await this.page.waitForSelector(selector, { timeout });
      Logger.info(`Element found: ${selector}`, scenarioName);
    } catch (error) {
      Logger.error(`Element not found within timeout: ${selector}`, error as Error, scenarioName);
      throw error;
    }
  }
}
