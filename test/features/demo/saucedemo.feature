Feature: SauceDemo Login

  Scenario Outline: Login with different users
    Given I am on the SauceDemo login page
    When I login with username "<username>"
    Then I should see "<message>"

    Examples:
      | username       | message                                  |
      | standard_user  | Products                                 |
      | locked_out_user| Sorry, this user has been locked out.   |