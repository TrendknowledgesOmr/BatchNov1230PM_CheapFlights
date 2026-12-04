import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "playwright"
import HomePage from "../pages/staysearchpage.js";
import FlightPage from "../pages/flightsearchpage.js";

setDefaultTimeout(30000)


Before(async function () {
    //Initializing the variable
    this.browser = null;
    this.context = null;
    this.page = null;
    this.homepage = null;
    this.flightpage = null;

    this.browser = await chromium.launch({ headless: false });

    this.context = await this.browser.newContext({
        recordVideo:{
            dir:'test-result/videos'
        }
    });

    await this.context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true

    })

    this.page = await this.context.newPage();
    this.homepage = new HomePage(this.page)
    this.flightpage = new FlightPage(this.page)
    })

After(async function () {
    
        await this.page.close();

        await this.context.close();
    
    
        await this.browser.close();

});