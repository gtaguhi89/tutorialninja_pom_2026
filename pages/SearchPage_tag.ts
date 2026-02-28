import { expect, Page } from "@playwright/test";

export class SearchPage{
    readonly page: Page;

    constructor(page:Page){
        this.page = page;
    }

    async searchFor(term: string){
      await this.page.getByRole('textbox', { name: 'Search' }).fill(term);
      await this.page.locator('#search').getByRole('button').click();
    }

    async expectAllProductsContain(term:string){
        const products = await this.page.locator('.caption h4').allTextContents();
            console.log(products); // ['iMac', 'MacBook', 'MacBook Air', 'MacBook Pro']
        
            for(let elem of products){
                expect(elem.toLowerCase()).toContain(term);
            }
    }


    async expectNoProducts(){
        await expect(this.page.getByText('There is no product that')).toBeVisible();
    }
}
