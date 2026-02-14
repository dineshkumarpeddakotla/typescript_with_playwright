# Reporting & Parallel Execution Integration - Complete Guide

## What's New

Your BDD framework now includes:

### ✅ Features Added

1. **Comprehensive Logging System**
   - Multiple log levels (INFO, WARN, ERROR, DEBUG)
   - Automatic page state logging
   - Element action tracking
   - Assertion logging

2. **Screenshot Capture**
   - Automatic on test failure
   - HTML page dumps on failure
   - Manual screenshots in tests
   - Full page and element screenshots

3. **Allure Reports Integration**
   - Professional test reporting
   - Artifact attachments (screenshots, logs)
   - Beautiful HTML reports
   - Test execution timeline

4. **Parallel Execution**
   - Run tests concurrently (4 workers by default)
   - Configurable worker count
   - Isolated test instances
   - Faster test execution

---

## Installation

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Verify Installation

```bash
npm run bdd -- --version
cucumber-js version should be 10.0.1 or higher
```

---

## Usage Examples

### Example 1: Basic Test with Logging

#### Feature File
```gherkin
Feature: User Login with Logging
  
  Scenario: Successful login with detailed logs
    Given I navigate to the Playwright website
    When I log a message to the report "Navigated to homepage"
    And the page loads
    Then I log a message to the report "Page loaded successfully"
    And I take a screenshot named "loaded-page"
    And the page title should contain "Playwright"
```

#### Step Definition
```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../support/world';
import { Logger } from '../support/logger';

Given('I navigate to the login page', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Starting navigation to login page', scenarioName);
  
  try {
    await this.navigateTo('https://app.example.com/login');
    Logger.info('Navigation successful', scenarioName);
  } catch (error) {
    Logger.error('Navigation failed', error as Error, scenarioName);
    throw error;
  }
});

When('I enter credentials {string} and {string}',
  async function (this: PlaywrightWorld, email: string, password: string) {
    const scenarioName = this.scenario?.name || 'unknown';
    Logger.info(`Entering credentials for: ${email}`, scenarioName);
    
    await this.page?.fill('input[name="email"]', email);
    Logger.logElementAction('fill', 'email field', scenarioName);
    
    await this.page?.fill('input[name="password"]', password);
    Logger.logElementAction('fill', 'password field', scenarioName);
  });

Then('I should see dashboard', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  
  try {
    await this.waitForElement('.dashboard', 10000);
    Logger.info('Dashboard element found', scenarioName);
    
    const isDashboardVisible = await this.page?.isVisible('.dashboard');
    Logger.logAssertion('dashboard visible', 'dashboard visible', !!isDashboardVisible, scenarioName);
    
    expect(isDashboardVisible).toBeTruthy();
    
    // Take screenshot of successful login
    await this.takeScreenshot('successful-login');
  } catch (error) {
    Logger.error('Dashboard not found', error as Error, scenarioName);
    // Screenshot is automatically taken on failure
    throw error;
  }
});
```

---

### Example 2: Test with Screenshot Assertions

```gherkin
Feature: Visual Testing with Screenshots
  
  Scenario: Verify UI elements with screenshots
    Given I navigate to the Playwright website
    And I wait for element "body"
    Then I take a screenshot named "page-init"
    When I click on the "Get started" link
    And I wait for element "h1"
    Then I take a screenshot named "after-navigation"
    And I log a message to the report "Navigation completed with visual confirmation"
```

---

### Example 3: Parallel Execution

#### Run Command
```bash
# Run 4 tests in parallel
npm run bdd:parallel

# Expected output:
# [1] Running: User Login
# [2] Running: Product Search
# [3] Running: Checkout
# [4] Running: Payment
# [1] ✓ User Login (2.5s)
# [2] ✓ Product Search (3.2s)
# [3] ✗ Checkout (4.1s) - See allure-results/
# [4] ✓ Payment (1.8s)
# 
# Total time: 4.1s (parallel) vs 11.6s (sequential)
```

#### Best Practices for Parallel Tests

```gherkin
Feature: Isolated Tests for Parallel Execution

  Scenario: User A login
    # Each scenario uses unique data
    Given I navigate to login page
    And I log a message to the report "User A login attempt"
    When I enter credentials "userA+{timestamp}@example.com" and "pass123"
    Then I should see dashboard
    And I take a screenshot named "userA-dashboard"

  Scenario: User B login
    # Different user data
    Given I navigate to login page
    And I log a message to the report "User B login attempt"
    When I enter credentials "userB+{timestamp}@example.com" and "pass456"
    Then I should see dashboard
    And I take a screenshot named "userB-dashboard"
```

---

## Generated Artifacts

### Screenshot Outputs

```
screenshots/
├── homepage_2026-02-14T10-30-45-123Z.png
├── login-page_2026-02-14T10-30-46-456Z.png
├── dashboard_2026-02-14T10-30-47-789Z.png
└── checkout-error_2026-02-14T10-30-50-000Z_FAILED.png
```

### Logs

```
logs/
├── User_Login_2026-02-14T10-30-45-123Z.log
├── Product_Search_2026-02-14T10-30-46-456Z.log
└── Checkout_Flow_2026-02-14T10-30-47-789Z.log
```

### HTML Dumps

```
html-dumps/
├── checkout-error_2026-02-14T10-30-50-000Z_FAILED.html
└── payment-failed_2026-02-14T10-30-51-000Z_FAILED.html
```

### Allure Results

```
allure-results/
├── attachments/
│   ├── homepage_*.png
│   ├── scenario-logs_*.txt
│   └── error-page_*.html
└── *-result.json
```

---

## Logger API Reference

### Basic Logging

```typescript
import { Logger } from '../support/logger';

// Initialize (automatic in Before hook)
Logger.initialize();

// Log at different levels
Logger.info('Information message');
Logger.warn('Warning message');
Logger.error('Error message', errorObject);
Logger.debug('Debug information');

// Scenario-specific logging
Logger.startScenarioLogging('Scenario Name');
Logger.info('Message', 'Scenario Name');
Logger.writeScenarioLogs('Scenario Name');
```

### Specialized Logging

```typescript
// Log page state
Logger.logPageState(pageUrl, pageTitle);

// Log element interactions
Logger.logElementAction('click', 'button#submit');
Logger.logElementAction('fill', 'input[name="email"]');
Logger.logElementAction('select', 'option[value="us"]');

// Log assertions
Logger.logAssertion('expected', 'actual', passed);
Logger.logAssertion('User visible', 'Admin visible', false); // Assertion failed
```

### Log Output Examples

```
[2026-02-14T10:30:45.123Z] [INFO] Navigating to: https://playwright.dev/
[2026-02-14T10:30:45.456Z] [INFO] Page State: URL=https://playwright.dev/, Title=Playwright
[2026-02-14T10:30:46.789Z] [INFO] Element Action: click on link[Get started]
[2026-02-14T10:30:47.000Z] [INFO] Assertion PASSED: Expected "Installation", Got "Installation"
[2026-02-14T10:30:47.500Z] [ERROR] Failed to load resource: network error
```

---

## PlaywrightWorld Enhanced Methods

```typescript
// All these methods automatically log their actions
await this.navigateTo(url);           // Logs URL and page title
await this.clickLink(name);           // Logs element action
await this.isHeadingVisible(text);   // Logs element search
await this.getPageTitle();            // Returns title
await this.takeScreenshot(name);      // Takes screenshot with logging
await this.logMessage(msg, level);    // Custom logging
await this.waitForElement(selector);  // Logs wait with timeout
```

---

## Report Generation & Viewing

### Generate Allure Report

```bash
# One-command solution
npm run allure:report

# Or manually:
allure generate allure-results --clean -o allure-report
allure open allure-report
```

### Report Contents

The Allure report includes:

1. **Overview**
   - Total tests run
   - Pass/Fail/Skip counts
   - Success rate
   - Execution time

2. **Test Details**
   - Each scenario result
   - Duration
   - Status
   - Attachments (screenshots, logs)

3. **Failures**
   - Failed scenarios
   - Error messages
   - Stack traces
   - Evidence (screenshots, HTML)

4. **Timeline**
   - Execution timeline
   - Parallel workers visualization
   - Duration per test

5. **Attachments**
   - Screenshots on failure
   - HTML page dumps
   - Test logs
   - Custom artifacts

---

## Parallel Execution Configuration

### Default Setup

```javascript
// cucumber.js
module.exports = {
  default: {
    parallel: 4,  // 4 workers
    // ... other config
  }
};
```

### Custom Configuration

```javascript
// Change to 8 parallel workers
module.exports = {
  default: {
    parallel: 8,
  }
};

// Or sequential execution for debugging
module.exports = {
  sequential: {
    parallel: 1,  // Single worker
  }
};
```

### Run Variations

```bash
# 4 workers (default)
npm run bdd

# 4 workers explicitly
npm run bdd:parallel

# Sequential (debugging)
npm run bdd -- --profile sequential

# Specific feature with parallelization
npm run bdd -- features/login.feature --parallel 4

# Specific tag with parallelization
npm run bdd -- --tags "@smoke" --parallel 8
```

---

## Troubleshooting

### Problem: Logs not appearing in reports

**Solution:**
```typescript
// Ensure scenario name is correct
const scenarioName = this.scenario?.name || 'unknown';
Logger.info('Message', scenarioName);  // Pass scenario name
```

### Problem: Screenshots not captured

**Solution:**
```typescript
// Verify page is ready
await this.page?.waitForLoadState('networkidle');
await this.takeScreenshot('name');
```

### Problem: Parallel tests interfering

**Solution:**
```typescript
// Use unique data per scenario
const uniqueId = Date.now();
const testEmail = `test+${uniqueId}@example.com`;

// Or use scenario name
const uniqueId = this.scenario?.name || 'unknown';
```

### Problem: Allure report won't generate

**Solution:**
```bash
# Clean and regenerate
rm -rf allure-report/
npm run allure:report

# Check if allure-commandline is installed
npm ls allure-commandline
```

---

## Performance Metrics

### Parallel Execution Benefits

```
Sequential Execution (4 tests):
├─ Test 1: 5s
├─ Test 2: 4s
├─ Test 3: 6s
└─ Test 4: 3s
Total: 18s

Parallel Execution (4 workers):
├─ Worker 1: Test 1 (5s)
├─ Worker 2: Test 2 (4s)
├─ Worker 3: Test 3 (6s)
├─ Worker 4: Test 4 (3s)
Total: 6s (3x faster)
```

### Memory Considerations

Each parallel worker:
- Browser instance: ~150-200 MB
- Context/Page: ~50-100 MB
- Total per worker: ~200-300 MB

For 4 workers: ~800 MB - 1.2 GB total

---

## Integration with CI/CD

### GitHub Actions Example

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run bdd:parallel
      - run: npm run allure:report
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: allure-report
          path: allure-report/
```

### GitLab CI Example

```yaml
e2e:
  stage: test
  script:
    - npm install
    - npm run bdd:parallel
    - npm run allure:report
  artifacts:
    paths:
      - allure-report/
    when: always
```

---

## Best Practices Checklist

- [ ] Use descriptive log messages
- [ ] Log at appropriate levels (INFO for normal, ERROR for failures)
- [ ] Take screenshots at critical points
- [ ] Use unique test data in parallel scenarios
- [ ] Clean up resources in After hooks
- [ ] Review Allure reports after test runs
- [ ] Monitor parallel execution for resource usage
- [ ] Document custom logging in step definitions
- [ ] Use scenario names for log tracking
- [ ] Attach relevant artifacts to reports

---

## File Structure Overview

```
features/
├── step_definitions/
│   ├── playwright.steps.ts        # Standard Playwright steps
│   ├── logging.steps.ts           # Logging & screenshot steps
│   └── ... other steps
├── support/
│   ├── world.ts                   # PlaywrightWorld (enhanced with logging)
│   ├── hooks.ts                   # Hooks with screenshot on failure
│   ├── logger.ts                  # Logger utility class
│   ├── allure-reporter.ts         # Allure integration
│   └── custom-world.ts            # Extended utilities
└── *.feature                      # Feature files

cucumber.js                        # Config with parallel settings
package.json                       # Updated dependencies

allure-results/                    # Generated test results
├── attachments/                   # Screenshots, logs, etc
screenshots/                       # All captured screenshots
logs/                             # Test execution logs
html-dumps/                       # HTML page dumps
allure-report/                    # Generated HTML report
```

---

## Next Steps

1. **Run Sample Tests**
   ```bash
   npm run bdd
   ```

2. **View Generated Artifacts**
   ```bash
   ls -la screenshots/
   ls -la logs/
   ```

3. **Generate Allure Report**
   ```bash
   npm run allure:report
   ```

4. **Try Parallel Execution**
   ```bash
   npm run bdd:parallel
   ```

5. **Create Your Own Tests**
   - Add feature files
   - Implement step definitions with logging
   - Take meaningful screenshots
   - Review reports

---

## Resources

- [Allure Documentation](https://docs.qameta.io/allure/)
- [Cucumber.js Docs](https://cucumber.io/docs/cucumber/)
- [Playwright API](https://playwright.dev/docs/api/class-page)
- [Winston Logger](https://github.com/winstonjs/winston)

---

## Support

For issues or questions:
1. Check `ALLURE_AND_PARALLEL_GUIDE.md`
2. Review example step definitions
3. Check logs in `logs/` directory
4. Run with sequential mode for debugging: `npm run bdd -- --profile sequential`

