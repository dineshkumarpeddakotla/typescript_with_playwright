# BDD Quick Reference

## Common Gherkin Keywords

```gherkin
Feature:      Describe the feature being tested
Background:   Steps that run before each scenario
Scenario:     Individual test case
Given:        Set up the initial state
When:         Perform an action
Then:         Verify the expected outcome
And:          Additional step (combines with Given/When/Then)
But:          Negative step (combines with Given/When/Then)
```

## Step Definition Syntax

```typescript
import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';

// Given - Setup/precondition
Given('I navigate to {string}', async function (this: PlaywrightWorld, url: string) {
  await this.navigateTo(url);
});

// When - Action
When('I click {string}', async function (this: PlaywrightWorld, selector: string) {
  await this.page?.click(selector);
});

// Then - Assertion
Then('I see {string}', async function (this: PlaywrightWorld, text: string) {
  const isVisible = await this.page?.isVisible(`text=${text}`);
  expect(isVisible).toBe(true);
});

// Hooks
Before(async function (this: PlaywrightWorld) {
  // Runs before each scenario
});

After(async function (this: PlaywrightWorld) {
  // Runs after each scenario
});
```

## PlaywrightWorld Methods

```typescript
// Navigation
await this.navigateTo(url)              // Go to URL
await this.page?.goto(url)              // Direct goto

// Interaction
await this.clickLink(name)              // Click link by name
await this.page?.click(selector)        // Click by selector
await this.page?.fill(selector, text)   // Fill input field
await this.page?.type(selector, text)   // Type in field

// Verification
await this.getPageTitle()               // Get page title
await this.isHeadingVisible(text)       // Check heading
await this.page?.isVisible(selector)    // Check element visibility

// Direct Playwright access
this.page                               // Full Playwright Page API
this.browser                            // Browser instance
this.context                            // Browser context
```

## Test Execution

```bash
# All tests
npm run bdd

# Watch mode (reruns on file changes)
npm run bdd:watch

# Specific file
npm run bdd -- features/login.feature

# By tag(s)
npm run bdd -- --tags "@smoke"
npm run bdd -- --tags "@smoke and @critical"
npm run bdd -- --tags "not @slow"

# Dry run (validate syntax only)
npm run bdd -- --dry-run

# Parallel execution
npm run bdd -- --parallel 4
```

## Tagging Scenarios

```gherkin
@smoke @critical
Scenario: Login works
  Given...
  When...
  Then...
```

Common tags:
- `@smoke` - Quick smoke tests
- `@regression` - Full regression suite
- `@critical` - Must-pass tests
- `@ui` - UI-specific tests
- `@api` - API tests
- `@slow` - Long-running tests
- `@skip` - Skip this scenario

## Common Assertions

```typescript
import { expect } from '@playwright/test';

expect(title).toContain('text')
expect(title).toBe('exact text')
expect(title).toMatch(/regex/)
expect(value).toBeTruthy()
expect(value).toBeFalsy()
expect(value).toBeNull()
expect(value).toBeDefined()
expect(array).toContain(item)
expect(array.length).toBe(3)
```

## Reports

Generated after tests:
- `cucumber-report.html` - Interactive HTML report
- `cucumber-report.json` - Machine-readable data

View HTML report:
```bash
open cucumber-report.html
```

## Parameter Types in Steps

```typescript
// String
When('I enter {string}', ...)
// Usage: When I enter "hello"

// Number
When('I wait {int} seconds', ...)
// Usage: When I wait 5 seconds

// Floating point
When('I wait {float} seconds', ...)
// Usage: When I wait 5.5 seconds

// Word (no spaces)
When('I click {word}', ...)
// Usage: When I click button
```

## Best Practices

✅ **DO:**
- Use descriptive scenario names
- Keep steps simple and reusable
- Avoid technical jargon in Gherkin
- Use meaningful step parameters
- Tag related scenarios
- Maintain DRY principle

❌ **DON'T:**
- Use "and" instead of "then" for assertions
- Put implementation details in Gherkin
- Create fragile selectors
- Use page-specific terminology
- Hardcode test data
- Skip meaningful assertions

## Debugging Tips

```typescript
// Add debug output
console.log('Current URL:', await this.page?.url());
console.log('Page title:', await this.getPageTitle());

// Take screenshot for debugging
await this.page?.screenshot({ path: 'debug.png' });

// Pause and inspect
await this.page?.pause();

// Check element details
const element = await this.page?.$('selector');
console.log(await element?.textContent());
```

## File Organization

```
features/
├── feature_files.feature        # Gherkin scenarios
├── step_definitions/
│   └── *.steps.ts              # Step implementations
└── support/
    ├── world.ts                # Context class
    ├── hooks.ts                # Before/After
    └── helpers.ts              # Utility functions
```

---

For full documentation, see **BDD_GUIDE.md**
