Feature: Browser window handling

  @regression @popup
  Scenario: Verify new browser window

    Given I navigate to windows page
    When I open a new browser window
    Then I should verify the new window heading
    And I should return to the original window