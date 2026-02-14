import * as fs from 'fs';
import * as path from 'path';

/**
 * Simple logger utility that logs to both console and Allure reports
 * Supports multiple log levels: INFO, WARN, ERROR, DEBUG
 */
export class Logger {
  private static logDir = './logs';
  private static scenarioLogs: Map<string, string[]> = new Map();

  /**
   * Initialize logger directory
   */
  static initialize() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Start logging for a scenario
   */
  static startScenarioLogging(scenarioName: string) {
    this.scenarioLogs.set(scenarioName, []);
  }

  /**
   * Log info level message
   */
  static info(message: string, scenarioName?: string) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [INFO] ${message}`;
    
    console.log(`\x1b[36m${logMessage}\x1b[0m`); // Cyan color
    this.addToScenarioLog(logMessage, scenarioName);
  }

  /**
   * Log warning level message
   */
  static warn(message: string, scenarioName?: string) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [WARN] ${message}`;
    
    console.warn(`\x1b[33m${logMessage}\x1b[0m`); // Yellow color
    this.addToScenarioLog(logMessage, scenarioName);
  }

  /**
   * Log error level message
   */
  static error(message: string, error?: Error, scenarioName?: string) {
    const timestamp = new Date().toISOString();
    const errorStack = error ? `\n${error.stack}` : '';
    const logMessage = `[${timestamp}] [ERROR] ${message}${errorStack}`;
    
    console.error(`\x1b[31m${logMessage}\x1b[0m`); // Red color
    this.addToScenarioLog(logMessage, scenarioName);
  }

  /**
   * Log debug level message
   */
  static debug(message: string, scenarioName?: string) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [DEBUG] ${message}`;
    
    console.log(`\x1b[90m${logMessage}\x1b[0m`); // Gray color
    this.addToScenarioLog(logMessage, scenarioName);
  }

  /**
   * Log page state (URL, title, etc)
   */
  static logPageState(pageUrl: string, pageTitle: string, scenarioName?: string) {
    const logMessage = `Page State: URL=${pageUrl}, Title=${pageTitle}`;
    this.info(logMessage, scenarioName);
  }

  /**
   * Log element interaction
   */
  static logElementAction(action: string, selector: string, scenarioName?: string) {
    const logMessage = `Element Action: ${action} on ${selector}`;
    this.info(logMessage, scenarioName);
  }

  /**
   * Log assertion
   */
  static logAssertion(expected: string, actual: string, result: boolean, scenarioName?: string) {
    const status = result ? '✓ PASSED' : '✗ FAILED';
    const logMessage = `Assertion ${status}: Expected "${expected}", Got "${actual}"`;
    result ? this.info(logMessage, scenarioName) : this.error(logMessage, undefined, scenarioName);
  }

  /**
   * Write scenario logs to file
   */
  static writeScenarioLogs(scenarioName: string) {
    const logs = this.scenarioLogs.get(scenarioName) || [];
    if (logs.length === 0) return;

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = path.join(this.logDir, `${scenarioName}_${timestamp}.log`);
    
    try {
      fs.writeFileSync(fileName, logs.join('\n'), 'utf-8');
      console.log(`Logs saved to: ${fileName}`);
    } catch (error) {
      console.error(`Failed to write logs: ${error}`);
    }
  }

  /**
   * Get all logs for a scenario
   */
  static getScenarioLogs(scenarioName: string): string {
    const logs = this.scenarioLogs.get(scenarioName) || [];
    return logs.join('\n');
  }

  /**
   * Clear logs for a scenario
   */
  static clearScenarioLogs(scenarioName: string) {
    this.scenarioLogs.delete(scenarioName);
  }

  /**
   * Add message to scenario log
   */
  private static addToScenarioLog(message: string, scenarioName?: string) {
    if (scenarioName) {
      if (!this.scenarioLogs.has(scenarioName)) {
        this.scenarioLogs.set(scenarioName, []);
      }
      this.scenarioLogs.get(scenarioName)!.push(message);
    }
  }
}
