// Example: How to extend PlaywrightWorld with custom utilities
// This file shows common patterns used in BDD testing

import { PlaywrightWorld } from './world';
import { expect, Page } from '@playwright/test';

export class CustomWorld extends PlaywrightWorld {
  
  // Fill form fields
  async fillForm(formData: Record<string, string>) {
    if (!this.page) throw new Error('Page not initialized');
    
    for (const [fieldName, value] of Object.entries(formData)) {
      await this.page.fill(`input[name="${fieldName}"]`, value);
    }
  }

  // Select dropdown option
  async selectDropdown(selector: string, option: string) {
    if (!this.page) throw new Error('Page not initialized');
    await this.page.selectOption(selector, option);
  }

  // Wait for element
  async waitForElement(selector: string, timeout = 5000) {
    if (!this.page) throw new Error('Page not initialized');
    await this.page.waitForSelector(selector, { timeout });
  }

  // Get element text
  async getElementText(selector: string): Promise<string> {
    if (!this.page) throw new Error('Page not initialized');
    return await this.page.textContent(selector) || '';
  }

  // Verify element contains text
  async elementContainsText(selector: string, text: string) {
    if (!this.page) throw new Error('Page not initialized');
    const element = await this.page.$(selector);
    const content = await element?.textContent();
    expect(content).toContain(text);
  }

  // Take screenshot
  async takeScreenshot(fileName: string): Promise<string> {
    if (!this.page) throw new Error('Page not initialized');
    const screenshotPath = `./screenshots/${fileName}.png`;
    await this.page.screenshot({ path: screenshotPath });
    return screenshotPath;
  }

  // Hover over element
  async hoverOver(selector: string) {
    if (!this.page) throw new Error('Page not initialized');
    await this.page.hover(selector);
  }

  // Check element visibility
  async isElementVisible(selector: string): Promise<boolean> {
    if (!this.page) throw new Error('Page not initialized');
    return await this.page.isVisible(selector);
  }

  // Clear field and enter text
  async clearAndFillField(selector: string, text: string) {
    if (!this.page) throw new Error('Page not initialized');
    await this.page.fill(selector, '');
    await this.page.fill(selector, text);
  }
}
