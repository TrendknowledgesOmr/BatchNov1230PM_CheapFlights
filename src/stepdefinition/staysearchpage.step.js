import { Given, When, Then } from "@cucumber/cucumber";
import {expect} from '@playwright/test'

Given('user launches Cheapflights stays application', async function (){
await this.homepage.navigateTo();
});

Then('stays homepage should be displayed', async function (){
await expect(this.page).toHaveURL(/\/stays/);
});

When('user entering the {string}', async function (destination){
await this.homepage.enterdestination(destination)
});

When('user click the search button', async function (){
await this.homepage.clickingsearchbutton()
});