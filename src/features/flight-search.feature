Feature:Validating Cheapflights automation 

Scenario Outline: User Search for Flight
Given User Navigate on Cheapflight Home Page
When User Select ViewBox 
And User Selects From City as "<From>"
And User Selcts To City as "<To>"
And User Selects Economy "<Class>"
And User Clicks on Search button
Then User Sholud See the list of avaliable flights page

Examples:
|From   |To   |Class  |
|Chennai|Delhi|Economy|