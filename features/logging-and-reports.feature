Feature: Test with Logging and Screenshots
  As a QA Engineer
  I want to see detailed logs and screenshots in my test reports
  So that I can better debug test failures

  Scenario: Verify logging and screenshots
    Given I navigate to the Playwright website
    When I log a message to the report "Testing logging feature"
    And the page loads
    Then I should see a heading with the text "Installation"
    And I take a screenshot named "installation-page"

  @debug
  Scenario: Test with custom logging
    Given I navigate to the Playwright website
    When I take a screenshot named "homepage"
    And I log a message to the report "Homepage loaded successfully"
    Then the page title should contain "Playwright"
    And I log a message to the report "Title assertion passed"
