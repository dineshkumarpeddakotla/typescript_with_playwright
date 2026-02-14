module.exports = {
  default: {
    require: [
      'features/support/**/*.ts',
      'features/step_definitions/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:cucumber-report.html',
      'json:cucumber-report.json',
      '@cucumber/pretty-formatter',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    // Parallel execution configuration
    parallel: 4, // Number of parallel workers
  },

  // Configuration for sequential execution (debugging)
  sequential: {
    require: [
      'features/support/**/*.ts',
      'features/step_definitions/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:cucumber-report.html',
      'json:cucumber-report.json',
      '@cucumber/pretty-formatter',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    parallel: 1, // Single worker for sequential execution
  },

  // Configuration for Allure reports
  allure: {
    require: [
      'features/support/**/*.ts',
      'features/step_definitions/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'json:cucumber-report.json',
      '@cucumber/pretty-formatter',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    parallel: 4,
  },
};
