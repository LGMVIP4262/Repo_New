import {test, expect} from '@playwright/test';

test('login test', async({page})=>{
    await page.goto('https://sauce-demo.myshopify.com/');
    await page.getByRole('link', {name: 'Log In'}).click();
    await page.locator('#customer_email').fill('bhargaviyadlapalli96@gmail.com');
    await page.locator('#customer_password').fill('Bhargav@2282');
    await page.getByRole('button', {name : 'Sign In'}).click();
});