# BDD Framework Architecture

## Component Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Your Test Suite                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Cucumber.js (BDD Test Runner)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ • Parses .feature files                              │  │
│  │ • Loads step definitions                             │  │
│  │ • Executes scenarios                                 │  │
│  │ • Generates reports                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│           Step Definitions (TypeScript)                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Given/When/Then step implementations                │  │
│  │ Maps Gherkin language to code                        │  │
│  │ Contains test logic and assertions                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│            PlaywrightWorld Context                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ • Manages Browser instance                           │  │
│  │ • Manages BrowserContext                             │  │
│  │ • Manages Page instance                              │  │
│  │ • Provides helper methods                            │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│             Playwright (Browser Automation)                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ • Launch chromium, firefox, webkit browsers          │  │
│  │ • Navigate to URLs                                   │  │
│  │ • Interact with elements (click, fill, etc)          │  │
│  │ • Run assertions                                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  Web Application                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ The app being tested                                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## File Execution Flow

```
npm run bdd
     │
     ▼
cucumber.js (reads config)
     │
     ▼
Load feature files (features/*.feature)
     │
     ▼
Load support files (hooks.ts, world.ts)
     │
     ▼
Load step definitions (*.steps.ts)
     │
     ▼
For each Scenario:
  │
  ├─ Before Hook
  │  └─ launchBrowser() - Create browser/context/page
  │
  ├─ Execute Given steps
  ├─ Execute When steps  
  ├─ Execute Then steps
  │
  ├─ After Hook
  │  └─ closeBrowser() - Cleanup resources
  │
  └─ Generate report
```

## Feature File to Code Mapping

```
.feature file (Gherkin)          step definitions (.steps.ts)
────────────────────────         ─────────────────────────────

Feature: Login                    [Describe functionality]

Scenario: User logs in
│                    
├─ Given I navigate to           Given('I navigate to {string}',
│  the login page                 async (url) => { ... })
│
├─ When I enter                  When('I enter {string}',
│  "user@example.com"             async (email) => { ... })
│
└─ Then I see the                Then('I see {string}',
   dashboard                      async (text) => { ... })
```

## Directory Structure Details

```
features/
│
├── 📝 *.feature
│   └─ Gherkin scenarios (human-readable)
│      Example: playwright.feature
│      Example: advanced.feature
│      Example: ecommerce.feature
│
├── step_definitions/
│   └─ *.steps.ts
│      └─ Maps Gherkin to code
│         Example: playwright.steps.ts
│
└── support/
    │
    ├── world.ts
    │   └─ PlaywrightWorld class
    │      ├─ Browser instance
    │      ├─ Context instance
    │      ├─ Page instance
    │      └─ Helper methods
    │
    ├── hooks.ts
    │   └─ Before/After hooks
    │      ├─ Before: Launch browser
    │      └─ After: Close browser
    │
    └── custom-world.ts
        └─ Extended utilities
           ├─ fillForm()
           ├─ selectDropdown()
           ├─ waitForElement()
           ├─ takeScreenshot()
           └─ ... more methods
```

## Test Execution Lifecycle

```
1. START TEST EXECUTION
   │
   ├─► Load Configuration (cucumber.js)
   │   ├─ Require files: support/**, step_definitions/**
   │   ├─ Use ts-node for TypeScript
   │   └─ Set up formatters
   │
   ├─► Read Feature Files (features/*.feature)
   │   └─ Parse Gherkin syntax
   │
   ├─► For Each Scenario:
   │   │
   │   ├─► BEFORE HOOK
   │   │   └─ await this.launchBrowser()
   │   │      ├─ browser = await chromium.launch()
   │   │      ├─ context = await browser.newContext()
   │   │      └─ page = await context.newPage()
   │   │
   │   ├─► Execute Step 1 (Given)
   │   │   ├─ Match step text to implementation
   │   │   ├─ Extract parameters
   │   │   └─ Execute async function with 'this' = world
   │   │
   │   ├─► Execute Step 2 (When)
   │   │   └─ [Same as above]
   │   │
   │   ├─► Execute Step 3 (Then)
   │   │   └─ [Same as above]
   │   │
   │   ├─► AFTER HOOK
   │   │   └─ await this.closeBrowser()
   │   │      ├─ await context.close()
   │   │      └─ await browser.close()
   │   │
   │   └─► Record Result (Pass/Fail)
   │
   ├─► Generate Reports
   │   ├─ HTML report (cucumber-report.html)
   │   └─ JSON report (cucumber-report.json)
   │
   └─ END TEST EXECUTION
```

## Data Flow in a Scenario

```
Gherkin Step Text
      │
      ▼
Step Definition Matches
      │
      ▼
Extract Parameters (if any)
      │
      ▼
Execute async function
      │
      ├─► Access 'this.page' (Playwright Page)
      ├─► Access 'this.browser' (Playwright Browser)
      ├─► Access 'this.context' (Playwright Context)
      │
      ▼
Call Playwright API methods
      │
      ├─► await this.page.goto(url)
      ├─► await this.page.click(selector)
      ├─► await this.page.fill(selector, text)
      │
      ▼
Run Assertions
      │
      ├─► expect(value).toBe(expected)
      ├─► expect(element).toBeVisible()
      │
      ▼
Record Step Result (Pass/Fail/Skipped)
```

## Configuration Flow

```
package.json (scripts)
      │
      ├─ "bdd": "cucumber-js"
      └─ "bdd:watch": "cucumber-js --watch"
            │
            ▼
      cucumber.js (config file)
            │
            ├─ require: features/support/**/*.ts
            ├─ require: features/step_definitions/**/*.ts
            ├─ requireModule: ts-node/register
            ├─ format: progress-bar, html, json
            │
            ▼
      ts-node processes TypeScript
            │
            ├─ Reads tsconfig.json
            ├─ Compiles .ts files on-the-fly
            │
            ▼
      Cucumber executes test scenarios
```

## Technology Stack

```
Browser Level:     Chromium, Firefox, Safari
                        ▲
                        │
                        │ (WebDriver Protocol)
                        │
Automation:        Playwright / @playwright/test
                        ▲
                        │
                        │ (TypeScript Code)
                        │
Test Logic:        Step Definitions (Gherkin → Code)
                        ▲
                        │
                        │ (Gherkin Syntax)
                        │
Test Scenarios:    Feature Files (Plain English)
                        ▲
                        │
                        │ (Cucumber Framework)
                        │
Test Runner:       Cucumber.js
                        ▲
                        │
                        │ (npm scripts)
                        │
CLI:               Terminal (npm run bdd)
```

---

This architecture ensures:
✅ Separation of concerns (Gherkin, Steps, Automation)
✅ Reusable step definitions
✅ Shared browser context across steps
✅ Automatic cleanup with hooks
✅ Easy maintenance and scalability
