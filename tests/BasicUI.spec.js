
const {test} = require('@playwright/test');


test('Logintest', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/");
});