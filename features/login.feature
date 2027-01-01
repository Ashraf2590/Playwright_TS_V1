Feature: Login functionality

  @smoke @login
  Scenario: Verify successful login

    Given I navigate to the login page
    When I enter valid credentials from Excel
    And I click on login
    Then I should see successful login message
    And I should see logout button