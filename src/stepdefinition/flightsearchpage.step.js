import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

Given('User Navigate on Cheapflight Home Page', async function () {
    await this.flightpage.navigateTo()

});

When('User Select ViewBox', async function() {
    await this.flightpage.SelectViewBox()
});

When('User Selects From City as {string}', async function(From) {
  await this.flightpage.SelectFrom()
});

When('User Selcts To City as {string}', async function(To) {
 await this.flightpage.SelectDestination()
});

When('User Selects Economy {string}',async function(Class) {
  await this.flightpage.SelectEconomy();
});

When('User Clicks on Search button', async function() {
  await this.flightpage.ClickSearch()
});

Then('User Sholud See the list of avaliable flights page', async function() {
await expect(this.page).toHaveURL(/\/flight-search\/MAA-DEL\//);
});
