# BDD Troubleshooting & Best Practices

## Common Issues & Solutions

### ❌ Issue: "Cannot find module '@cucumber/cucumber'"

**Solution:**
```bash
npm install
```

Ensure all dependencies are installed from `package.json`.

---

### ❌ Issue: TypeScript compilation errors

**Solution:**
Check `tsconfig.json` exists and is properly configured:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true
  }
}
```

---

### ❌ Issue: "Step 'xxx' is undefined"

**Cause:** Step definition doesn't exist or has wrong syntax

**Solution:**
1. Copy the undefined step from console output
2. Create matching step definition:
```typescript
Given('the exact text from error', async function (this: PlaywrightWorld) {
  // Implementation here
});
```

---

### ❌ Issue: Browser doesn't launch

**Cause:** Playwright browser binary not installed

**Solution:**
```bash
npx playwright install
```

---

### ❌ Issue: "Page not initialized" error

**Cause:** Step definition used before `Before` hook ran

**Solution:**
Ensure hooks are loaded:
- Place `hooks.ts` in `features/support/`
- Run: `npm run bdd`

---

### ❌ Issue: Tests pass locally but fail in CI/CD

**Common causes:**
- Browser not installed in CI environment
- Timeouts too short for CI
- Different screen resolution

**Solution:**
```typescript
// Add timeout configuration
await this.page?.waitForSelector(selector, { timeout: 10000 });

// Use dynamic waits
await this.page?.waitForLoadState('networkidle');
```

---

### ❌ Issue: "Cannot find 'this' context"

**Cause:** Using arrow function instead of regular function

**Wrong:**
```typescript
Given('step', async () => { // ❌ No 'this'
  // ...
});
```

**Right:**
```typescript
Given('step', async function (this: PlaywrightWorld) { // ✅ Has 'this'
  // ...
});
```

---

## Best Practices

### ✅ 1. Write Clear Gherkin

**Bad:**
```gherkin
Scenario: Test
  Given something happens
  When something else happens
  Then check result
```

**Good:**
```gherkin
Scenario: User can reset forgotten password
  Given I navigate to the login page
  When I click "Forgot password" link
  And I enter my email address
  Then I receive a reset confirmation email
```

### ✅ 2. Reuse Steps

**Bad** - Creating duplicate steps:
```typescript
Given('I navigate to page A', async function (this: PlaywrightWorld) {
  await this.navigateTo('https://example.com/a');
});

Given('I navigate to page B', async function (this: PlaywrightWorld) {
  await this.navigateTo('https://example.com/b');
});
```

**Good** - Using parameters:
```typescript
Given('I navigate to {string}', async function (this: PlaywrightWorld, url: string) {
  await this.navigateTo(url);
});

// Usage in feature:
// Given I navigate to "https://example.com/a"
```

### ✅ 3. Organize Step Definitions

```typescript
// features/step_definitions/

// By domain
login.steps.ts          // All login-related steps
checkout.steps.ts       // All checkout steps
common.steps.ts         // Shared steps (navigation, etc)

// NOT mixed together in one file
```

### ✅ 4. Use Meaningful Parameters

**Bad:**
```gherkin
When I perform action with "value1" and "value2"
```

**Good:**
```gherkin
When I fill the signup form with email "user@example.com" and password "SecurePass123"
```

### ✅ 5. Avoid Technical Details in Gherkin

**Bad:**
```gherkin
When I click the button with id "submit-btn" using CSS selector
```

**Good:**
```gherkin
When I click the submit button
```

### ✅ 6. Organize Tests with Tags

```gherkin
@smoke @critical
Scenario: Essential user flow
  ...

@regression
Scenario: Edge case handling
  ...

@slow
Scenario: Long-running process
  ...
```

Run selectively:
```bash
npm run bdd -- --tags "@smoke"
npm run bdd -- --tags "not @slow"
```

### ✅ 7. Use Background for Common Setup

**Without Background:**
```gherkin
Scenario: View products
  Given I navigate to the shop
  And I log in
  When I search for "laptop"
  Then I see results

Scenario: Add to cart
  Given I navigate to the shop
  And I log in
  When I click "Add to cart"
  Then item is in cart
```

**With Background:**
```gherkin
Background:
  Given I navigate to the shop
  And I log in

Scenario: View products
  When I search for "laptop"
  Then I see results

Scenario: Add to cart
  When I click "Add to cart"
  Then item is in cart
```

### ✅ 8. Handle Async/Await Properly

```typescript
// ✅ Correct - await all async operations
When('I submit the form', async function (this: PlaywrightWorld) {
  await this.page?.click('button[type="submit"]');
  await this.page?.waitForNavigation();
});

// ❌ Wrong - forgetting await
When('I submit the form', async function (this: PlaywrightWorld) {
  this.page?.click('button[type="submit"]'); // Missing await!
});
```

### ✅ 9. Use Proper Assertions

```typescript
import { expect } from '@playwright/test';

// ✅ Good
Then('I see the success message', async function (this: PlaywrightWorld) {
  const message = await this.page?.textContent('.success-message');
  expect(message).toContain('Success');
});

// ❌ Bad - Silent failure
Then('I see the success message', async function (this: PlaywrightWorld) {
  const element = await this.page?.isVisible('.success-message');
  // Just checking - not asserting!
});
```

### ✅ 10. Extend PlaywrightWorld for Utilities

**Don't repeat code:**
```typescript
// ❌ In every step
When('I fill login form', async function (this: PlaywrightWorld) {
  await this.page?.fill('input[name="username"]', 'user@example.com');
  await this.page?.fill('input[name="password"]', 'password');
});

// ✅ Create helper method
// In support/world.ts
async fillLoginForm(email: string, password: string) {
  await this.page?.fill('input[name="username"]', email);
  await this.page?.fill('input[name="password"]', password);
}

// In step definitions
When('I fill login form', async function (this: PlaywrightWorld) {
  await this.fillLoginForm('user@example.com', 'password');
});
```

### ✅ 11. Handle Element Visibility Properly

```typescript
// ✅ Wait for element before interaction
Then('I should see the profile button', async function (this: PlaywrightWorld) {
  await this.page?.waitForSelector('.profile-button');
  const isVisible = await this.page?.isVisible('.profile-button');
  expect(isVisible).toBe(true);
});

// ❌ Check without waiting
Then('I should see the profile button', async function (this: PlaywrightWorld) {
  const isVisible = await this.page?.isVisible('.profile-button');
  expect(isVisible).toBe(true); // May fail if not loaded yet
});
```

### ✅ 12. Use Specific Locators

**Bad:**
```typescript
await this.page?.click('button'); // Which button?
await this.page?.fill('input', 'text'); // Which input?
```

**Good:**
```typescript
// By role
await this.page?.getByRole('button', { name: 'Submit' }).click();
await this.page?.getByLabel('Email').fill('user@example.com');

// By name attribute
await this.page?.fill('input[name="email"]', 'user@example.com');

// By placeholder
await this.page?.fill('input[placeholder="Enter email"]', 'user@example.com');
```

### ✅ 13. Data-Driven Tests with Examples

```gherkin
Scenario Outline: Login with different credentials
  Given I navigate to login page
  When I enter "<email>" and "<password>"
  Then I see "<result>"

  Examples:
    | email            | password | result  |
    | valid@example.com | correct | success |
    | invalid@test.com  | wrong   | failure |
    | empty             |         | error   |
```

### ✅ 14. Handle Flaky Tests

```typescript
// Add retries for flaky selectors
async clickElement(selector: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await this.page?.click(selector);
      return;
    } catch (e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, 500)); // Wait before retry
    }
  }
}
```

### ✅ 15. Document Complex Steps

```typescript
/**
 * Fills out the complete registration form with validation
 * @param email - User email address
 * @param password - Must be at least 8 characters
 * @param phone - Valid phone number format required
 */
Given('I fill the registration form with email {string}, password {string}, and phone {string}',
  async function (this: PlaywrightWorld, email: string, password: string, phone: string) {
    // Implementation
  }
);
```

## Testing Pyramid Strategy

```
                    △
                   /|\
                  / | \
                 /  |  \  E2E Tests (Few)
                /   |   \  - Full user flows
               /    |    \ - Complex scenarios
              /     |     \ - Slow, expensive
             /      |      \
            /───────┼───────\
           /        |        \  API/Component Tests (More)
          /         |         \ - Business logic
         /          |          \ - Faster
        /───────────┼───────────\ - Cheaper
       /            |            \  Unit Tests (Most)
      /             |             \ - Individual functions
     /              |              \ - Very fast
    /───────────────┼───────────────\

BDD fits best in the E2E and API levels
- Use BDD for user-facing features
- Use traditional unit tests for functions
```

## Performance Tips

### ⚡ 1. Run Tests in Parallel

```bash
npm run bdd -- --parallel 4
```

### ⚡ 2. Use Headless Mode

```typescript
// In cucumber.js config
use: {
  headless: true // Don't open browser UI
}
```

### ⚡ 3. Skip Slow Tests

```gherkin
@slow
Scenario: Time-consuming report generation
  ...
```

```bash
npm run bdd -- --tags "not @slow"
```

### ⚡ 4. Reuse Page Between Scenarios (Use with Caution)

```typescript
// Don't close browser between tests
// Only for integration test suites
```

---

## Maintenance Checklist

- [ ] Update Gherkin when business requirements change
- [ ] Keep step definitions DRY and reusable
- [ ] Review and refactor step definitions quarterly
- [ ] Monitor flaky tests and fix root causes
- [ ] Keep test data current
- [ ] Update selectors when UI changes
- [ ] Archive old/obsolete tests
- [ ] Document complex scenarios
- [ ] Review test reports regularly

---

## Resources

- [Cucumber Best Practices](https://cucumber.io/docs/bdd/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Gherkin Syntax Guide](https://cucumber.io/docs/gherkin/)

