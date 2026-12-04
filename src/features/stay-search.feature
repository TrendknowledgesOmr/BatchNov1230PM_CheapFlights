Feature: Cheapflights Stay Search

  Scenario Outline: Verify user can launch stays application
    Given user launches Cheapflights stays application
    Then stays homepage should be displayed
    When user entering the "<destination>"
    When user click the search button

Examples:
|destination|
|New Zealand|

# .