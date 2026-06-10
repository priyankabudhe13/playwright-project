Feature: Harmony UI Login
    Background:
    Given I open the Harmony login page
    When I login with valid credentials  
    Then I should click on ok button

    Scenario: Login with valid credentials
    Then I should land on Harmony home page
    
    Scenario: ECAS_LTSS_PACE_Assessor Role 
        Then I should land on Harmony home page
    Then I select ECAS_LTSS_PACE_Assessor role and click Go

Scenario: Search consumer with lastname and dob
Then I should land on Harmony home page
    Then I select ECAS_LTSS_PACE_Assessor role and click Go
    And I clicked on the Members tab
    And I click on file and Add New Consumer search
   