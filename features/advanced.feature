Feature: Advanced Playwright Testing
  Testing various user interactions and page elements

  @smoke
  Scenario: Search functionality
    Given I navigate to the Playwright website
    When the page loads
    Then the page should display correctly

  @regression
  Scenario: Verify documentation exists
    Given I navigate to the Playwright website
    Then the page title should contain "Playwright"

  @ui
  Scenario: Multiple navigation steps
    Given I navigate to the Playwright website
    When I click on the "Get started" link
    Then I should see a heading with the text "Installation"
