// import { test, expect } from '@playwright/test';
// import { BasePage } from '../pages/BasePage';
// import { TopSliderPage } from '../pages/TopSliderPage';

// let basePage: BasePage;
// let topSliderPage: TopSliderPage;

// test.beforeEach(async({page})=>{
//     basePage = new BasePage(page);
//     topSliderPage = new TopSliderPage(page);

//     await basePage.open();
// });

// test.skip( ({browserName})=> browserName === 'webkit', 'Skipping wibkit on Windows');


// test.describe('Slider', ()=>{
    
//     test('Test Next Button', async({page})=>{

//         topSliderPage.clicknNextButton();

        

//         if(await page.getByRole('link', { name: 'iPhone' }).nth(1).isVisible()){
//             console.log('---Visible img iPhone---');

//             topSliderPage.clicknNextButton();
//             await expect(page.getByRole('img', { name: 'MacBookAir' }).first()).toBeVisible();
//         }
        
//         else if(await page.getByRole('link', { name: 'MacBookAir' }).nth(1).isVisible()){
//             console.log('---Visible img MacBookAir---');

//              topSliderPage.clicknNextButton();
//             await expect(page.getByRole('img', { name: 'iPhone' }).first()).toBeVisible();
//         }

      
//     });


//     test('Test Prev Button', async({page})=>{

//          topSliderPage.clickPrevButton();


//         if(await page.getByRole('link', { name: 'iPhone' }).nth(1).isVisible()){
//             await page.locator('.swiper-button-prev').first().click();
//             await expect(page.getByRole('img', { name: 'MacBookAir' }).nth(1)).toBeVisible();
        
//         }
//         else if(await page.getByRole('link', { name: 'MacBookAir' }).nth(1).isVisible()){
           
//             await page.locator('.swiper-button-prev').first().click();
//             await expect(page.getByRole('img', { name: 'iPhone' }).nth(1)).toBeVisible();

//         }
      
//     });


//     test('Indicators', async({page})=>{
//         await page.locator('.swiper-pagination-bullet').first().click();
    
//         await expect(page.getByRole('link', { name: 'iPhone' }).first()).toBeVisible();
        
//         await page.locator('.swiper-pagination > span:nth-child(2)').first().click();

//         await  expect(page.getByRole('img', { name: 'MacBookAir' }).nth(1)).toBeVisible();
//     });


// });




