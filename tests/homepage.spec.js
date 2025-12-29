import { test } from '@playwright/test';
import { HomePageModel } from '../node_modules/models/home-page-model';    

test('Home Page Navigation', async ({ page }) => {
  const homePage = new HomePageModel(page);
  await homePage.navigateToHomePage();
  await homePage.clickSampleAppLink();
});
