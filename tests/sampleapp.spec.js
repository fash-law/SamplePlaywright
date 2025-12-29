import { test } from '@playwright/test';
import { SampleAppModel } from '../node_modules/models/sample-app-model.js';


test.describe('Sample App Login Test scenario', () => {
test('test successful login', async ({ page }) => {
  const sampleApp = new SampleAppModel(page);
  await sampleApp.navigate();
  await sampleApp.login('jon', 'pwd');
  await sampleApp.expectWelcomeMessage('jon');


    // await page.getByRole('link', { name: 'Sample App' }).click();
  // await page.getByRole('textbox', { name: 'User Name' }).click();
  // await page.getByRole('textbox', { name: 'User Name' }).fill('jon');
  // await page.getByRole('textbox', { name: 'User Name' }).press('Tab');
  // await page.getByRole('textbox', { name: '********' }).fill('pwd');
  // await page.getByRole('button', { name: 'Log In' }).click();
  // await page.getByText('Welcome, jon!').click();
});

test('test blank username', async ({ page }) => {

  const sampleApp = new SampleAppModel(page);
  await sampleApp.navigate();
  await sampleApp.login('', 'pwd');
  await sampleApp.expectInvalidLoginMessage('Invalid username/password');


//   await page.goto('http://uitestingplayground.com/home');
//   await page.getByRole('link', { name: 'Sample App' }).click();
//   await page.getByRole('textbox', { name: 'User Name' }).click();
//   await page.getByRole('textbox', { name: 'User Name' }).fill('wrong_user');
//   await page.getByRole('textbox', { name: 'User Name' }).press('Tab');
//   await page.getByRole('textbox', { name: '********' }).fill('wrong_password');
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await expect(page.getByText('Invalid username or password.')).toBeVisible();
});

test('invalid password', async ({ page }) => {
  const sampleApp = new SampleAppModel(page);
  await sampleApp.navigate();
  await sampleApp.login('jon', 'wrong_password');
  await sampleApp.expectInvalidLoginMessage('Invalid username/password'); 


//   await page.goto('http://uitestingplayground.com/home');
//   await page.getByRole('link', { name: 'Sample App' }).click();
//   await page.getByRole('textbox', { name: 'User Name' }).click();
//   await page.getByRole('textbox', { name: 'User Name' }).fill('jon');
//   await page.getByRole('textbox', { name: 'User Name' }).press('Tab');
//   await page.getByRole('textbox', { name: '********' }).fill('wrong_password');
//   await page.getByRole('button', { name: 'Log In' }).click();
//   await expect(page.getByText('Invalid username or password.')).toBeVisible();

});

test('logout after login', async ({ page }) => {
  const sampleApp = new SampleAppModel(page);
  await sampleApp.navigate();
  await sampleApp.login('jon', 'pwd');
  await sampleApp.expectWelcomeMessage('jon');
  await sampleApp.logout();

});

})
