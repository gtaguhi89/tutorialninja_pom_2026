import {test, expect} from '@playwright/test';
import {BasePage} from '../pages/BasePage';
import { LoginPage } from '../pages/LoginPage';


let basePage: BasePage;
let loginPage: LoginPage;



test.beforeEach(async({page})=>{

   basePage = new BasePage(page);
   loginPage = new LoginPage(page);

   await basePage.open();
   await loginPage.gotoLoginPage();
   await loginPage.expectLoginPageUrlAndTitle();

});

test.skip(({browserName}) => browserName === 'webkit', 'Skipping wibkit in Windows');

test.describe('Login ', ()=>{

      test('Login with valid email and valid password', async({page})=>{
         
         await loginPage.login('gtaguhi89@gmail.com', 'qqww1212');

         await loginPage.expectAccountPage();

         await loginPage.logout();

         await loginPage.expectLogout();
         
         await page.getByRole('link', { name: 'Continue' }).click();

         await basePage.expectHomePage();
      });



      test('Session persists after page refresh', async({page})=>{
      
         await loginPage.login('gtaguhi89@gmail.com', 'qqww1212');

           // Assert login success BEFORE refresh
         await loginPage.expectAccountPage();

          // Refresh the page
         await page.reload();

          // Assert session is still active AFTER refresh
         await loginPage.expectAccountPage();

      });



      const negativeTerms = [
         {name: 'Valid email and invalid password', email: 'taguhi89@gmail.com', password: 'qqw'},
         {name: 'Invalid email and valid password', email: 'tag@gmail.com', password: 'qqww1212'},
         {name: 'Invalid email and invalid password', email: 'tag@gmail.com', password: 'ghghjkjk'},
         {name: 'Empty email and empty password', email: '', password: ''},
         {name: 'Empty email and filled password', email: '', password: 'qqww1212'},
         {name: 'Filled email and empty password', email: 'tag@gmail.com', password: ''},
         {name: 'Invalid email format', email: 'tagmail.com', password: 'qqww1212'},
         {name: 'Email with leading and trailing spaces', email: '   gtaguhi89@gmail.com.  ', password: 'qqww1212'}
      ]
     
      for (let term of negativeTerms){

         test(term.name, async({page})=>{

            await loginPage.login(term.email, term.password);
            await loginPage.expectAlertErrorMessage();
         
         });
      }

        

});


