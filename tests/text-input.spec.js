import { test } from '@playwright/test';
import { TextInputModel } from '../node_modules/models/text-input-model.js';

test.describe('test input field', () => {
test.only('test input field with valid data', async ({ page }) => {

    const textInput = new TextInputModel(page);     
    await textInput.navigate();
    await textInput.fillInputField('Playwright Test');
    await textInput.expectInputFieldValue('Playwright Test');
    await textInput.clickChangeButton();



    // await page.goto('http://uitestingplayground.com/textinput');
    // await page.locator('#newButtonName').fill('Playwright Test');
    // await expect(page.locator('#newButtonName')).toHaveValue('Playwright Test');
    // await page.getByRole('button', { name: 'Change' }).click();
    // await expect(page.getByRole('button', { name: 'Playwright Test' })).toBeVisible();


    })
 
});