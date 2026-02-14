Feature: Complete Test with All Logs and Reports
  As a QA Engineer
  I want to verify that all logs, screenshots, and reports are captured
  So that I have complete test execution evidence

  @logs-example
  Scenario: Comprehensive test with detailed logging
    Given I navigate to the Playwright website
    When I log a message to the report "Test started - navigating to homepage"
    And the page loads
    When I log a message to the report "Page loaded successfully - checking title"
    Then the page title should contain "Playwright"
    When I log a message to the report "Title verified - proceeding to next step"
    And I take a screenshot named "homepage-loaded"
    When I click on the "Get started" link
    And I wait for element "h1"
    When I log a message to the report "Installation page loaded - taking screenshot"
    Then I take a screenshot named "installation-page"
    And I log a message to the report "Test completed successfully - all logs captured"

  @screenshots-example
  Scenario: Multiple screenshot capture for reporting
    Given I navigate to the Playwright website
    And I log a message to the report "Starting screenshot capture test"
    Then I take a screenshot named "step-1-initial"
    When I log a message to the report "Initial screenshot captured"
    And the page loads
    Then I take a screenshot named "step-2-after-load"
    When I log a message to the report "After load screenshot captured"
    And the page title should contain "Playwright"
    When I log a message to the report "All screenshots captured and logged to report"

  @logging-levels @debug
  Scenario: Test with different logging levels
    Given I navigate to the Playwright website
    When I log a message to the report "INFO: Starting test execution"
    And I log warning message "WARNING: Some non-critical issue detected"
    And the page loads
    When I log a message to the report "INFO: Page loaded successfully"
    Then the page should display correctly
    And I log a message to the report "INFO: All assertions passed"
