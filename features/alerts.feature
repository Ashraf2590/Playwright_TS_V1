Feature: JavaScript alert handling

  @regression @alerts
  Scenario: Handle JavaScript alerts

    Given I navigate to JavaScript alerts page
    When I accept JavaScript alert
    And I dismiss JavaScript confirmation
    And I enter text in JavaScript prompt
    Then I should see the correct alert results