Feature: Dashboard Module

  As an authenticated user
  I want to view dashboard information
  So that I can monitor application activities

  Background:
    Given the user is logged into the application

  @Smoke
  Scenario: Dashboard Loads Successfully
    Then the Dashboard page should be displayed

  @Regression
  Scenario: Verify Dashboard Widgets
    Then all dashboard widgets should be visible

  @Regression
  Scenario: Dashboard Data Accuracy
    Then all displayed statistics should match the backend data

  @Regression
  Scenario: Filter Dashboard Data
    When the user applies a filter
    Then filtered records should be displayed

  @Regression
  Scenario: Search Dashboard
    When the user searches using a keyword
    Then matching records should be displayed

  @Regression
  Scenario: Sort Dashboard Records
    When the user sorts the records by Name
    Then records should appear in ascending order

  @Regression
  Scenario: Responsive Layout
    When the dashboard is opened on desktop, tablet and mobile
    Then all widgets should remain visible without layout issues

  @Regression
  Scenario: Refresh Dashboard
    When the user refreshes the browser
    Then dashboard data should reload successfully

  @Security
  Scenario: Permission Based Visibility
    Given a normal user logs in
    Then admin widgets should not be displayed

  @Performance
  Scenario: Dashboard Performance
    Then the dashboard should load within three seconds

  @Negative
  Scenario: API Failure
    When the dashboard API returns an error
    Then an appropriate error message should be displayed