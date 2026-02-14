# 📚 BDD Framework - Complete Documentation Index

## 🚀 Getting Started

**Start here if you're new to the BDD framework:**

1. **[SETUP_COMPLETE.md](SETUP_COMPLETE.md)** - Quick setup and first steps
   - Installation instructions
   - Available commands  
   - What was created

2. **[BDD_GUIDE.md](BDD_GUIDE.md)** - Comprehensive guide
   - Project structure explanation
   - Writing BDD tests
   - Using PlaywrightWorld
   - Before/After hooks
   - Running tests with various options

## 📖 Learning Resources

**Dive deeper into specific topics:**

3. **[BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md)** - Syntax & command reference
   - Gherkin keywords
   - Step definition syntax
   - Common Playwright methods
   - Test execution commands
   - Parameter types
   - Common assertions
   - Debugging tips

4. **[BDD_ARCHITECTURE.md](BDD_ARCHITECTURE.md)** - System design & flow
   - Component diagrams
   - File execution flow
   - Feature file to code mapping
   - Test lifecycle
   - Data flow through scenarios
   - Configuration flow
   - Technology stack

## 🔧 Practical Help

**When you need to fix something:**

5. **[BDD_TROUBLESHOOTING.md](BDD_TROUBLESHOOTING.md)** - Issues & best practices
   - Common problems & solutions
   - Best practices (15 points)
   - Performance tips
   - Maintenance checklist
   - Anti-patterns to avoid

6. **[BDD_INTEGRATION_SUMMARY.md](BDD_INTEGRATION_SUMMARY.md)** - What was changed
   - New directory structure
   - Dependencies added
   - Key components
   - Benefits overview

## 📁 Example Tests in the Project

Learn by example from working tests:

- **[features/playwright.feature](features/playwright.feature)** - Basic examples
  - Page title verification
  - Link navigation
  - Element visibility checks

- **[features/advanced.feature](features/advanced.feature)** - Tagged scenarios
  - Using @smoke, @regression, @ui tags
  - Selective test execution

- **[features/ecommerce.feature](features/ecommerce.feature)** - Complex scenarios
  - Using Background for shared setup
  - Multiple scenario examples

## 🔍 Code Examples

View the actual implementations:

- **[features/step_definitions/playwright.steps.ts](features/step_definitions/playwright.steps.ts)** - Step implementations
  - Given, When, Then definitions
  - Playwright assertions
  - Parameter extraction

- **[features/support/world.ts](features/support/world.ts)** - PlaywrightWorld class
  - Browser management
  - Helper methods
  - Context/Page access

- **[features/support/hooks.ts](features/support/hooks.ts)** - Test lifecycle
  - Before hook (setup)
  - After hook (teardown)

- **[features/support/custom-world.ts](features/support/custom-world.ts)** - Extended utilities
  - Form filling helpers
  - Element interactions
  - Screenshot capture

## ⚙️ Configuration Files

Reference files for the BDD setup:

- **[cucumber.js](cucumber.js)** - Cucumber configuration
  - File loading order
  - Report formats
  - TypeScript support

- **[tsconfig.json](tsconfig.json)** - TypeScript configuration
  - Compiler options
  - Target configuration

- **[package.json](package.json)** - NPM configuration
  - Dependencies
  - Available scripts

## 🎯 Quick Commands

Most common commands you'll use:

```bash
# Run all BDD tests
npm run bdd

# Run tests in watch mode
npm run bdd:watch

# Run specific feature
npm run bdd -- features/playwright.feature

# Run tests by tag
npm run bdd -- --tags "@smoke"

# Run traditional Playwright tests
npm test
```

## 📊 Report Files (Generated After Tests)

After running tests, you'll find:

- **cucumber-report.html** - Beautiful interactive report
- **cucumber-report.json** - Machine-readable test data

## 🗺️ Navigation Guide

**Depending on what you want to do:**

### 👤 "I'm new to BDD"
1. Read: [BDD_GUIDE.md](BDD_GUIDE.md) - Introduction and concepts
2. Run: `npm run bdd` - See examples in action
3. Review: [features/playwright.feature](features/playwright.feature) - Understand scenarios
4. Check: [features/step_definitions/playwright.steps.ts](features/step_definitions/playwright.steps.ts) - See implementations

### 🏃 "I want to write tests quickly"
1. Copy: A scenario from [features/advanced.feature](features/advanced.feature)
2. Reference: [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md) - Syntax reminders
3. Implement: New step definitions in `features/step_definitions/`
4. Run: `npm run bdd -- --tags "@your-tag"`

### 🐛 "I'm debugging a failing test"
1. Check: [BDD_TROUBLESHOOTING.md](BDD_TROUBLESHOOTING.md) - Common issues
2. Use: Debugging tips from [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md)
3. Review: Test in [features/step_definitions/](features/step_definitions/)
4. Examine: [features/support/world.ts](features/support/world.ts) - Available methods

### 🏗️ "I want to extend the framework"
1. Read: [BDD_ARCHITECTURE.md](BDD_ARCHITECTURE.md) - How it works
2. Extend: [features/support/custom-world.ts](features/support/custom-world.ts) - Add utilities
3. Add: New hooks to [features/support/hooks.ts](features/support/hooks.ts)
4. Reference: [Playwright API docs](https://playwright.dev/docs/api/class-page)

### 📚 "I need to optimize tests"
1. Read: [BDD_TROUBLESHOOTING.md](BDD_TROUBLESHOOTING.md) - Performance tips
2. Apply: Best practices from that file
3. Monitor: Performance metrics in cucumber-report.html

### 🤝 "I'm onboarding a team member"
1. Share: This index file
2. Have them read: [SETUP_COMPLETE.md](SETUP_COMPLETE.md)
3. Run together: `npm run bdd`
4. Review: One example scenario together
5. Let them reference: [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md) while writing

## 📋 Document Quick Links

| What | Where | Why |
|------|-------|-----|
| **First time setup** | [SETUP_COMPLETE.md](SETUP_COMPLETE.md) | Get started quickly |
| **Full tutorial** | [BDD_GUIDE.md](BDD_GUIDE.md) | Learn complete framework |
| **Syntax cheatsheet** | [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md) | Quick lookup |
| **How it works** | [BDD_ARCHITECTURE.md](BDD_ARCHITECTURE.md) | Understand architecture |
| **Fix issues** | [BDD_TROUBLESHOOTING.md](BDD_TROUBLESHOOTING.md) | Solve problems |
| **What changed** | [BDD_INTEGRATION_SUMMARY.md](BDD_INTEGRATION_SUMMARY.md) | See changes made |

## 🎓 Learning Path

**Recommended order for learning:**

```
Week 1: Getting Started
├─ Run example tests: npm run bdd
├─ Read: BDD_GUIDE.md
└─ Review: Example feature files

Week 2: Writing Tests  
├─ Create your first .feature file
├─ Implement step definitions
├─ Reference: BDD_QUICK_REFERENCE.md
└─ Run your tests

Week 3: Mastering BDD
├─ Read: BDD_TROUBLESHOOTING.md best practices
├─ Extend: PlaywrightWorld class
├─ Study: BDD_ARCHITECTURE.md
└─ Optimize your test suite

Week 4+: Advanced Usage
├─ Use tags for selective runs
├─ Data-driven testing with Scenario Outline
├─ Custom hooks for complex setups
└─ Performance optimization
```

## 💡 Pro Tips

- 📖 Keep [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md) open while coding
- 🔍 Use VS Code search to find examples
- 🏃 Run `npm run bdd:watch` for rapid development
- 📊 Check `cucumber-report.html` after test runs
- 🔧 Extend `PlaywrightWorld` for reusable helpers
- 🏷️ Use tags to organize and filter tests

## 🆘 Need Help?

1. **Check** → [BDD_TROUBLESHOOTING.md](BDD_TROUBLESHOOTING.md)
2. **Reference** → [BDD_QUICK_REFERENCE.md](BDD_QUICK_REFERENCE.md)
3. **Learn** → [BDD_GUIDE.md](BDD_GUIDE.md)
4. **Study** → [features/](features/) examples

---

## 📞 Summary

**Your BDD framework includes:**
- ✅ 7 documentation files (including this index)
- ✅ 3 example feature files with 12+ scenarios
- ✅ Complete TypeScript support
- ✅ Playwright browser automation
- ✅ Automatic report generation
- ✅ Before/After hooks for setup/cleanup
- ✅ Extensible PlaywrightWorld class
- ✅ Best practices and troubleshooting guide

**You're ready to start testing! 🚀**

Start with: `npm install && npm run bdd`

---

Last updated: February 14, 2026
