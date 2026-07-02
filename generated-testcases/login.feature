Feature: Login Module

  As a registered user
  I want to log in securely
  So that I can access the application

  Background:
    Given the user navigates to the Login page

  @Smoke
  Scenario: Successful Login
    When the user enters a valid username and password
    And clicks the Login button
    Then the Dashboard should be displayed

  @Regression
  Scenario: Invalid Password
    When the user enters a valid username and an invalid password
    And clicks the Login button
    Then an "Invalid credentials" message should be displayed

  @Regression
  Scenario: Invalid Username
    When the user enters an invalid username and a valid password
    And clicks the Login button
    Then an "Invalid credentials" message should be displayed

  @Regression
  Scenario: Empty Username and Password
    When the user clicks the Login button without entering credentials
    Then validation messages should be displayed

  @Regression
  Scenario: Forgot Password
    When the user clicks the Forgot Password link
    Then the Reset Password page should be displayed

  @Security
  Scenario: SQL Injection Attempt
    When the user enters "' OR '1'='1" as username
    And enters "password" as password
    Then the login should be rejected

  @Security
  Scenario: Cross Site Scripting Attempt
    When the user enters "<script>alert('x')</script>" as username
    Then the login should fail

  @Regression
  Scenario: Session Expiry
    Given the user is logged in
    When the session expires
    Then the user should be redirected to the Login page

  @Regression
  Scenario: Logout
    Given the user is logged in
    When the user clicks Logout
    Then the Login page should be displayed

  @Security
  Scenario: Brute Force Lockout
    When the user enters invalid credentials five times
    Then the account should be locked temporarily