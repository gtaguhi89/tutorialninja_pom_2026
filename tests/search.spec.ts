import{test,expect} from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { SearchPage } from '../pages/SearchPage_tag';

let basePage:BasePage;
let searchPage:SearchPage;

test.beforeEach(async({page})=>{

    basePage = new BasePage(page);
    searchPage = new SearchPage(page);

    await basePage.open();
});

test.skip(({browserName})=> browserName == 'webkit', 'Skip webit');

test.describe('Search @search',()=>{

    const positiveTerms = ['mac', 'iphone'];

    for(let term of positiveTerms){

        test(`Search for ${term}`,async({page})=>{
             
            await searchPage.searchFor(term);
    
            await searchPage.expectAllProductsContain(term);      
        });
    
    }
    
    const negativeTerms = ['@macccccc', '123', 'kflwowl', '!!!!', 'banana', ''];

    for (let term of negativeTerms){

        test(`Search for ${term}`, async ({ page }) => {
            
            await searchPage.searchFor(term);
        
            await searchPage.expectNoProducts();
        });
    }

});





