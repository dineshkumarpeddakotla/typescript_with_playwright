import { When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';
import { Logger } from '../support/logger';

/**
 * Step definitions for logging and screenshot functionality
 */

When('I log a message to the report {string}', async function (this: PlaywrightWorld, message: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info(`[Custom Log] ${message}`, scenarioName);
  this.logMessage(message, 'info');
});

Then('I take a screenshot named {string}', async function (this: PlaywrightWorld, screenshotName: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info(`Taking screenshot: ${screenshotName}`, scenarioName);
  await this.takeScreenshot(screenshotName);
  Logger.info(`Screenshot saved: ${screenshotName}`, scenarioName);
});

When('I wait for element {string}', async function (this: PlaywrightWorld, selector: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info(`Waiting for element: ${selector}`, scenarioName);
  await this.waitForElement(selector);
});

When('I log warning message {string}', async function (this: PlaywrightWorld, message: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.warn(`[Warning] ${message}`, scenarioName);
  this.logMessage(message, 'warn');
});

When('I log error message {string}', async function (this: PlaywrightWorld, message: string) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.error(`[Error] ${message}`, undefined, scenarioName);
  this.logMessage(message, 'error');
});
