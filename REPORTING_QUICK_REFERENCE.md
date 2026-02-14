# Quick Reporting Reference

## Commands

```bash
# Run tests
npm run bdd                    # Standard execution
npm run bdd:watch             # Watch mode
npm run bdd:parallel          # 4 parallel workers

# Generate reports
npm run allure:report         # Generate & open Allure report
```

## Logging in Tests

### In Step Definitions

```typescript
import { Given } from '@cucumber/cucumber';
import { Logger } from '../support/logger';

Given('I do something', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Starting action', scenarioName);
  // ...
  Logger.info('Action complete', scenarioName);
});
```

### In Feature Files

```gherkin
Given I navigate to the website
When I log a message to the report "User logged in"
Then I take a screenshot named "dashboard"
```

## Log Levels

```typescript
Logger.info('Standard information')      // Blue - Normal flow
Logger.warn('Potential issue')           // Yellow - Warnings
Logger.error('Test failed', error)       // Red - Errors
Logger.debug('Variable value: ' + val)   // Gray - Debugging
```

## Screenshots

### Automatic (On Failure)
- Location: `screenshots/<name>_*_FAILED.png`
- HTML dump: `html-dumps/<name>_*_FAILED.html`
- Captured automatically in After hook

### Manual (In Tests)

```typescript
// In step definitions
Then('I capture state', async function (this: PlaywrightWorld) {
  await this.takeScreenshot('meaningful-name');
});

// In features
Then I take a screenshot named "homepage"
```

## Report Outputs

```
allure-results/           # Allure test data
├── attachments/          # Screenshots, logs
│   ├── *.png            # Screenshots
│   └── *.txt            # Logs
screenshots/             # All screenshots
logs/                    # Test logs
html-dumps/              # Page HTML
allure-report/           # Generated HTML report
```

## Parallel Execution

```bash
npm run bdd:parallel     # Run with 4 workers
```

Best practices:
- Use unique test data per scenario
- Avoid shared resources
- Isolate browser instances
- Use scenario-specific directories

## Common Patterns

### Logging Page State
```typescript
Logger.logPageState(await this.page?.url(), 
                   await this.getPageTitle());
```

### Logging Element Actions
```typescript
Logger.logElementAction('click', 'button#submit');
```

### Logging Assertions
```typescript
Logger.logAssertion('expected', 'actual', testPassed);
```

## Files & Structure

| File | Purpose |
|------|---------|
| `logger.ts` | Logging utility |
| `allure-reporter.ts` | Allure integration |
| `hooks.ts` | Screenshot on failure, logging |
| `world.ts` | World with logging methods |
| `logging.steps.ts` | Logging step definitions |

## Troubleshooting

| Issue | Solution |
|-------|----------|
| No logs in report | Check scenario name matches Logger calls |
| Screenshots missing | Verify page is ready before capture |
| Parallel failures | Run with `--profile sequential` to debug |
| Report not generating | Run `npm run allure:report` after tests |
