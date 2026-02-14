import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../support/world';
import { Logger } from '../support/logger';

Given('I navigate to the Playwright website', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Step: Navigate to Playwright website', scenarioName);
  await this.navigateTo('https://playwright.dev/');
});

When('the page loads', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Step: Wait for page to load', scenarioName);
  // Page already loaded in the Given step
  await this.page?.waitForLoadState('networkidle');
  Logger.info('Page loaded successfully', scenarioName);
});

Then('the page title should contain {string}', async function (this: PlaywrightWorld, expectedText: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  const title = await this.getPageTitle();
  Logger.info(`Step: Verify page title contains "${expectedText}"`, scenarioName);
  Logger.logAssertion(expectedText, title, title.includes(expectedText), scenarioName);
  expect(title).toContain(expectedText);
});

When('I click on the {string} link', async function (this: PlaywrightWorld, linkName: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info(`Step: Click on link "${linkName}"`, scenarioName);
  await this.clickLink(linkName);
});

Then('I should see a heading with the text {string}', async function (this: PlaywrightWorld, headingText: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info(`Step: Verify heading "${headingText}" is visible`, scenarioName);
  const isVisible = await this.isHeadingVisible(headingText);
  Logger.logAssertion('heading visible', 'heading visible', isVisible, scenarioName);
  expect(isVisible).toBe(true);
});

Then('the page should display correctly', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Step: Verify page displays correctly', scenarioName);
  if (!this.page) throw new Error('Page not initialized');
  const isVisible = await this.page.isVisible('body');
  Logger.logAssertion('body element visible', 'body element visible', isVisible, scenarioName);
  expect(isVisible).toBe(true);
});
