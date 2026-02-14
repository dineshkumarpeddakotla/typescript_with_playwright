import { Before, After, Status } from '@cucumber/cucumber';
import { PlaywrightWorld } from './world';
import { Logger } from './logger';
import { AllureReporter } from './allure-reporter';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Initialize logger before any scenario runs
 */
Before(async function (this: PlaywrightWorld) {
  Logger.initialize();
  AllureReporter.initialize();
  const scenarioName = this.scenario?.name || 'unknown';
  
  Logger.info(`Starting test scenario: ${scenarioName}`);
  Logger.startScenarioLogging(scenarioName);
  
  await this.launchBrowser();
  
  Logger.info(`Browser launched successfully for scenario: ${scenarioName}`);
});

/**
 * Capture screenshot and logs on test failure, then cleanup
 */
After(async function (this: PlaywrightWorld, { result, pickle }: any) {
  const scenarioName = pickle?.name || this.scenario?.name || 'unknown';
  
  try {
    // If test failed, capture screenshot and logs
    if (result?.status === Status.FAILED) {
      Logger.error(`Scenario FAILED: ${scenarioName}`);
      
      // Capture screenshot
      if (this.page) {
        try {
          const screenshotDir = './screenshots';
          if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
          }

          const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
          const screenshotPath = path.join(screenshotDir, `${scenarioName}_${timestamp}_FAILED.png`);
          
          await this.page.screenshot({ path: screenshotPath, fullPage: true });
          Logger.error(`Screenshot captured: ${screenshotPath}`);
          
          // Attach screenshot to Allure report
          AllureReporter.attachScreenshot(screenshotPath, scenarioName);
          
          // Log page details when failed
          const pageUrl = this.page.url();
          const pageTitle = await this.page.title();
          Logger.logPageState(pageUrl, pageTitle, scenarioName);

        } catch (screenshotError) {
          Logger.error('Failed to capture screenshot', screenshotError as Error, scenarioName);
        }
      }

      // Capture page content for debugging
      if (this.page) {
        try {
          const htmlDir = './html-dumps';
          if (!fs.existsSync(htmlDir)) {
            fs.mkdirSync(htmlDir, { recursive: true });
          }

          const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
          const htmlPath = path.join(htmlDir, `${scenarioName}_${timestamp}_FAILED.html`);
          const content = await this.page.content();
          
          fs.writeFileSync(htmlPath, content, 'utf-8');
          Logger.info(`HTML dump saved: ${htmlPath}`, scenarioName);
          
          // Attach HTML dump to Allure report
          AllureReporter.attachHtmlDump(htmlPath, scenarioName);

        } catch (htmlError) {
          Logger.error('Failed to dump HTML', htmlError as Error, scenarioName);
        }
      }
    } else if (result?.status === Status.PASSED) {
      Logger.info(`Scenario PASSED: ${scenarioName}`);
    } else {
      Logger.warn(`Scenario status: ${result?.status}`);
    }

    // Write scenario logs to file
    Logger.writeScenarioLogs(scenarioName);
    
    // Get all logs for the scenario and attach to Allure report
    const scenarioLogs = Logger.getScenarioLogs(scenarioName);
    if (scenarioLogs && scenarioLogs.trim().length > 0) {
      AllureReporter.attachLogs(scenarioLogs, scenarioName);
      Logger.info(`Logs attached to Allure report for: ${scenarioName}`);
    }

  } catch (afterHookError) {
    Logger.error('Error in After hook', afterHookError as Error, scenarioName);
  } finally {
    // Always close browser
    Logger.info(`Closing browser for scenario: ${scenarioName}`);
    await this.closeBrowser();
    Logger.info(`Scenario execution completed: ${scenarioName}`);
  }
});
