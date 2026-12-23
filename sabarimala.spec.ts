import {test, expect} from '@playwright/test';

test ('Opening sabarimala website', async({page})=>{
    await page.goto('https://sabarimalaonline.org/#/login');
    await expect(page).toHaveTitle(/Sabarimala Online/);
    await page.getByPlaceholder('Email Id/Mobile Number').fill('9398753453');
    await page.getByPlaceholder('Password').fill('Jeswanth@2282');
    await page.getByRole('button', {name: 'Login'}).click();
});