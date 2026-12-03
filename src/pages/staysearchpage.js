export default class HomePage{
    constructor(page){
        this.page = page 
        this.distination = page.locator('//input[@placeholder="Enter a city, hotel, airport, address or landmark"]')
        this.clicksearch = page.locator('//span[@class="A_8a-title"]')
         }
    async navigateTo(){
        await this.page.goto('https://www.in.cheapflights.com/stays/')
    }
    async enterdestination(destination){
        await this.distination.fill(destination)
    }
    async clickingsearchbutton(){
        await this.clicksearch.click()
    }
}