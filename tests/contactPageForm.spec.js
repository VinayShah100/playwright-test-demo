import {test, expect} from '@playwright/test'

test('contact from', async ({page})=>{
    await page.goto('http://127.0.0.1:5000/ContactForm')
    await page.getByPlaceholder('John Doe').fill('vinay shah')
    await page.getByPlaceholder('john@example.com').fill('demo@gmail.com')
    await page.getByPlaceholder('+1 (123) 456-7890').fill('1234567890')
    await page.getByPlaceholder('Your Company').fill('')
    await page.getByRole('radio', {name:'Business Website'}).click()
    await page.getByRole('radio', {name:'E-commerce Store'}).click()
    await page.getByRole('radio',{name:'Blog'}).click()
    await page.getByRole('radio',{name:'Portfolio'}).click()
    await page.getByRole('radio',{name:'Landing Page'}).click()
    
     await page.locator('select[name="budget"]').selectOption('$500 - $1000');
     await page.locator('select[name="timeline"]').selectOption('1 Month');
    
    await page.getByRole('checkbox', {name:'Contact Form'}).click()
    await page.getByRole('checkbox', {name:'Blog/News Section'}).click()
    await page.getByRole('checkbox', {name:'User Accounts'}).click()
    await page.getByRole('checkbox', {name:'Payment Processing'}).click()
    await page.getByRole('button', {name:'submit'}).click()
    // await expect(page.locator()).toBeVisible('Your website request has been submitted successfully!');
    
    
});