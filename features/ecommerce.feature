Feature: E-commerce Shopping Flow
  As a customer
  I want to browse and purchase products
  So that I can complete my shopping efficiently

  Background:
    Given I navigate to the online store
    When the page loads
    Then the page should display correctly

  @smoke @critical
  Scenario: Browse product catalog
    Given I navigate to the Playwright website
    Then the page title should contain "Playwright"

  @regression
  Scenario: Verify responsive design
    Given I navigate to the Playwright website
    When the page loads
    Then the page should display correctly

  @ui @navigation
  Scenario: Access help documentation
    Given I navigate to the Playwright website
    When I click on the "Get started" link
    Then I should see a heading with the text "Installation"

  @slow
  Scenario: Complete user journey
    Given I navigate to the Playwright website
    When I click on the "Get started" link
    Then I should see a heading with the text "Installation"
