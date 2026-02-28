import{test,expect} from '@playwright/test';
import {BasePage} from '../pages/BasePage';
import {MenuPage} from '../pages/MenuPage';


let basePage: BasePage;
let menuPage: MenuPage;


test.beforeEach(async({page})=>{
    basePage = new BasePage(page);
    menuPage = new MenuPage(page);

    await basePage.open();
});

test.skip(({browserName})=> browserName == 'webkit', 'Skip webit');


// HAYK
test.describe('Desktop Test @menu',()=>{

  const positiveTerms = [
    {name: 'Test PC', menu: 'Desktops', submenu: 'PC (0)', title: 'PC', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=20_26', heading: 'PC', isEmpty: true},
    {name: 'Mac Test', menu: 'Desktops', submenu: 'Mac (1)', title: 'Mac', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=20_27', heading: 'Mac', isEmpty: false},
    {name: 'ShowAllDesktops Test', menu: 'Desktops', submenu: 'Show AllDesktops', title: 'Desktops', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=20', heading: 'Desktops', isEmpty: false},
  ];
  
  for (let term of positiveTerms){
    test(term.name,async({page})=>{
        await menuPage.openCategoryFromMenu(term.menu, term.submenu);
        
        await basePage.expectTitleAndUrl(term.title, term.url);
      
        await menuPage.expectHeadingVisible(term.heading);

        if(term.isEmpty){
           await menuPage.expectEmptyProduct();  
        }
       
    });

  }

});


// HOMEWORK
test.describe('Laptops & Notebooks @menu',()=>{

  const positiveTerms = [
    {name: 'Macs Test', menu: 'Laptops & Notebooks', submenu: 'Macs (0)', title: 'Macs', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=18_46', heading: 'Macs',  isEmpty: true},
    {name: 'Windows', menu: 'Laptops & Notebooks', submenu: 'Windows (0)', title: 'Windows', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=18_45', heading: 'Windows',  isEmpty: true},
    {name: 'Show All Laptops & NoteBooks', menu: 'Laptops & Notebooks', submenu: 'Show AllLaptops & Notebooks', title: 'Laptops & Notebooks', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=18', heading: 'Laptops & Notebooks',  isEmpty: false},
  ];
    for (let term of positiveTerms){
      test(term.name ,async({page})=>{

      await menuPage.openCategoryFromMenu(term.menu, term.submenu);
     
      await basePage.expectTitleAndUrl(term.title, term.url);

      await menuPage.expectHeadingVisible(term.heading);
   
      if(term.isEmpty){
            await menuPage.expectEmptyProduct();
      }

    });
    }
   

});

// HOMEWORK 
test.describe('Component Test @menu',()=>{
    const positiveTerms = [
      {name: 'Mice and Trackballs Test', menu: 'Components', submenu: 'Mice and Trackballs (0)', title: 'Mice and Trackballs', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25_29', heading: 'Mice and Trackballs', isEmpty: true},
      {name: 'Monitors Test', menu: 'Components', submenu: 'Monitors (2)', title: 'Monitors', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25_28', heading: 'Monitors', isEmpty: false},
      {name: 'Printers Test', menu: 'Components', submenu: 'Printers (0)', title: 'Printers', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25_30', heading: 'Printers', isEmpty: true},
      {name: 'Scanners Test', menu: 'Components', submenu: 'Scanners (0)', title: 'Scanners', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25_31', heading: 'Scanners', isEmpty: true},
      {name: 'Web Cameras Test', menu: 'Components', submenu: 'Web Cameras (0)', title: 'Web Cameras', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25_32', heading: 'Web Cameras', isEmpty: true},
      {name: 'ShowAll Component Test', menu: 'Components', submenu: 'Show AllComponents', title: 'Components', url: 'https://tutorialsninja.com/demo/index.php?route=product/category&path=25', heading: 'Components', isEmpty: false},
    

    ];
    for (let term of positiveTerms){
      test(term.name,async({page})=>{

        await menuPage.openCategoryFromMenu(term.menu, term.submenu);
      
        await basePage.expectTitleAndUrl(term.title,term.url);
      
        await menuPage.expectHeadingVisible(term.heading); 

        
      if(term.isEmpty){
            await menuPage.expectEmptyProduct();
      }

    });

    }
    
});

