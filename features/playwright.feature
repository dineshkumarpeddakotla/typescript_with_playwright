Feature: Playwright Website Testing
  As a QA Engineer
  I want to test the Playwright website
  So that I can verify its functionality

  Scenario: Verify Playwright website title
    Given I navigate to the Playwright website
    When the page loads
    Then the page title should contain "Playwright"

  Scenario: Navigate to Getting Started page
    Given I navigate to the Playwright website
    When I click on the "Get started" link
    Then I should see a heading with the text "Installation"

  Scenario: Verify page contains heading
    Given I navigate to the Playwright website
    Then the page should display correctly
