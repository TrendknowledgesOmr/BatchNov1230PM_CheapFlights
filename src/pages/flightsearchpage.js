export default class FlightPage{
  constructor(page) {
    this.page = page
    this.viewBox = page.locator('//div[contains(@class, "c15uy-pres-default")]')
    this.One = page.getByText('One-way', { exact: true });
    this.From = page.locator('//div[@aria-label="Flight origin input"]//input');
    this.FromOption = page.locator('//div[contains(@class,"AmZ4")]');
    this.Destination = page.locator('//div[@aria-label="Flight destination input"]//input');
    this.Economy = this.page.getByText('Economy', { exact: true });
    this.Search = page.getByRole('button', { name: 'Search' });
}
async navigateTo() {
    await this.page.goto('https://www.in.cheapflights.com/')
}
async SelectViewBox() {
    await this.viewBox.click();
    await this.One.waitFor({ state: 'visible' });
    await this.One.click();
}
async SelectFrom() {
    await this.From.fill('Chennai');
    console.log(await this.FromOption.count());
}
    async SelectDestination() {
    await this.Destination.fill('Delhi');
    await this.page.getByText('Delhi').first().click();
}
async SelectEconomy(){
    await this.Economy.click()
}
async ClickSearch() {
    await this.Search.click();
}
}