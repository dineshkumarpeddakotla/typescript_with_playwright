import * as fs from 'fs';
import * as path from 'path';
import { Logger } from './logger';

/**
 * Allure Reporter - Integrates with Allure reporting framework
 * Handles attachment of screenshots, logs, and other artifacts to test reports
 */
export class AllureReporter {
  private static resultsDir = './allure-results';
  private static testId: string | null = null;

  /**
   * Initialize Allure results directory
   */
  static initialize() {
    if (!fs.existsSync(this.resultsDir)) {
      fs.mkdirSync(this.resultsDir, { recursive: true });
    }
  }

  /**
   * Set current test ID for tracking
   */
  static setTestId(testId: string) {
    this.testId = testId;
  }

  /**
   * Attach screenshot to Allure report
   */
  static attachScreenshot(screenshotPath: string, testName: string) {
    try {
      if (!fs.existsSync(screenshotPath)) {
        Logger.warn(`Screenshot file not found: ${screenshotPath}`);
        return;
      }

      const imageBuffer = fs.readFileSync(screenshotPath);
      const filename = path.basename(screenshotPath);

      // Create Allure result with attachment
      const attachmentDir = path.join(this.resultsDir, 'attachments');
      if (!fs.existsSync(attachmentDir)) {
        fs.mkdirSync(attachmentDir, { recursive: true });
      }

      const attachmentPath = path.join(attachmentDir, filename);
      fs.copyFileSync(screenshotPath, attachmentPath);

      Logger.info(`Screenshot attached to Allure report: ${filename}`);
    } catch (error) {
      Logger.error('Failed to attach screenshot', error as Error);
    }
  }

  /**
   * Attach logs to Allure report
   */
  static attachLogs(logs: string, testName: string) {
    try {
      if (!logs || logs.trim().length === 0) {
        return;
      }

      const logsDir = path.join(this.resultsDir, 'attachments');
      if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const logFileName = `${testName}_logs_${timestamp}.txt`;
      const logPath = path.join(logsDir, logFileName);

      fs.writeFileSync(logPath, logs, 'utf-8');
      Logger.info(`Logs attached to Allure report: ${logFileName}`);
    } catch (error) {
      Logger.error('Failed to attach logs', error as Error);
    }
  }

  /**
   * Attach HTML dump to Allure report
   */
  static attachHtmlDump(htmlPath: string, testName: string) {
    try {
      if (!fs.existsSync(htmlPath)) {
        Logger.warn(`HTML file not found: ${htmlPath}`);
        return;
      }

      const htmlBuffer = fs.readFileSync(htmlPath);
      const filename = path.basename(htmlPath);

      const attachmentDir = path.join(this.resultsDir, 'attachments');
      if (!fs.existsSync(attachmentDir)) {
        fs.mkdirSync(attachmentDir, { recursive: true });
      }

      const attachmentPath = path.join(attachmentDir, filename);
      fs.copyFileSync(htmlPath, attachmentPath);

      Logger.info(`HTML dump attached to Allure report: ${filename}`);
    } catch (error) {
      Logger.error('Failed to attach HTML dump', error as Error);
    }
  }

  /**
   * Create Allure test result JSON
   */
  static createTestResult(
    testName: string,
    status: 'passed' | 'failed' | 'skipped',
    duration: number,
    error?: Error,
    attachments?: string[]
  ) {
    try {
      const testId = this.generateId();
      const timestamp = new Date().getTime();

      const result: {
        uuid: string;
        historyId: string;
        name: string;
        status: 'passed' | 'failed' | 'skipped';
        stage: string;
        start: number;
        stop: number;
        duration: number;
        parameters: never[];
        labels: { name: string; value: string }[];
        links: never[];
        attachments: string[];
        steps: never[];
        statusDetails?: {
          message: string;
          trace?: string;
        };
      } = {
        uuid: testId,
        historyId: testName,
        name: testName,
        status: status,
        stage: 'finished',
        start: timestamp,
        stop: timestamp + duration,
        duration: duration,
        parameters: [],
        labels: [
          { name: 'framework', value: 'cucumber-js' },
          { name: 'language', value: 'typescript' },
          { name: 'thread', value: process.pid.toString() },
        ],
        links: [],
        attachments: attachments || [],
        steps: [],
      };

      if (error) {
        result['statusDetails'] = {
          message: error.message,
          trace: error.stack,
        };
      }

      const resultPath = path.join(this.resultsDir, `${testId}-result.json`);
      fs.writeFileSync(resultPath, JSON.stringify(result, null, 2), 'utf-8');

      Logger.info(`Allure test result created: ${testId}`);
      return testId;
    } catch (error) {
      Logger.error('Failed to create Allure test result', error as Error);
    }
  }

  /**
   * Generate unique ID
   */
  private static generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Get Allure results directory
   */
  static getResultsDir(): string {
    return this.resultsDir;
  }
}
