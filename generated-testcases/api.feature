Feature: REST API Testing

  As a QA Engineer
  I want to validate REST APIs
  So that application services work correctly

  Background:
    Given the API endpoint is available

  @Smoke
  Scenario: Validate Authentication Token
    Given a valid authentication token
    When the user sends a GET request
    Then the response status should be 200

  @Regression
  Scenario: Invalid Authentication Token
    Given an invalid authentication token
    When the user sends a GET request
    Then the response status should be 401

  @Regression
  Scenario: Missing Authentication Token
    When the user sends a request without a token
    Then the response status should be 401

  @Regression
  Scenario: Create Resource
    When the user sends a POST request with valid data
    Then the resource should be created successfully

  @Regression
  Scenario: Update Resource
    When the user sends a PUT request
    Then the resource should be updated successfully

  @Regression
  Scenario: Delete Resource
    When the user sends a DELETE request
    Then the resource should be deleted successfully

  @Regression
  Scenario: Validate Response Schema
    When the user sends a GET request
    Then the response should match the expected schema

  @Regression
  Scenario: Invalid Endpoint
    When the user sends a request to an invalid endpoint
    Then the response status should be 404

  @Regression
  Scenario: Invalid Payload
    When the user submits an invalid request body
    Then the response status should be 400

  @Regression
  Scenario: Rate Limiting
    When multiple requests are sent rapidly
    Then the response should return status code 429

  @Negative
  Scenario: Internal Server Error
    When the server encounters an exception
    Then the response status should be 500

  @Performance
  Scenario: API Response Time
    When the user sends a GET request
    Then the response time should be less than two seconds