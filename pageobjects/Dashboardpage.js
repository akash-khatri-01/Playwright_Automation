class Dashboardpage 
{
    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");   
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");


    }

    async searchProduct(productName){
        // Wait for products to load before counting, otherwise count() returns 0
        await this.productsText.first().waitFor();
        const title = await this.productsText.allTextContents();
        console.log(title);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            const name = (await this.products.nth(i).locator("b").textContent()).trim();
            if (name.toLowerCase() === productName.trim().toLowerCase()) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
        // await this.cart.click();
        // await this.page.locator("div li").first().waitFor();
        // const bool = await this.page.locator("h3:has-text('" + productName + "')").isVisible();
        // expect(bool).toBeTruthy();
            
    }

    async NavigateToCart() {
        await this.cart.click();
        await this.page.locator("div li").first().waitFor();
    }
}
module.exports = Dashboardpage;