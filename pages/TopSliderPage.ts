import {expect, Page} from '@playwright/test';

export class TopSliderPage{

    readonly page: Page;

    constructor(page: Page){
        this.page = page;
    }


    async clicknNextButton(){
         await this.page.locator('.swiper-button-next').first().click();
    }


    async clickPrevButton(){
        await this.page.locator('.swiper-button-prev').first().click();
    }

}