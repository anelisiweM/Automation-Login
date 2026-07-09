Feature: Login

  Scenario: Successful Login

    Given I open the application

    When I enter username "standard_user"

    And I enter password "secret_sauce"

    And I click login

    Then I should login successfully