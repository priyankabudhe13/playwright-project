import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test"; // <-- add this
import { CustomWorld } from "../../src/support/world";
import { LoginPage } from "../../src/pages/LoginPage";

Given("I open the Harmony login page", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.open(this.loginUrl);
});

When("I login with valid credentials", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.login(this.userId, this.password);
});

Then("I should land on Harmony home page", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.openHarmony(this.harmonyUrl);
});

Then('I should click on ok button', async function (this: CustomWorld) {
  const page = this.page!;
  // try multiple selectors and frames to be resilient if UI changes or the button is inside an iframe
  const selectors = ['#okBtn', 'text=OK', 'button:has-text("OK")', 'input[value="OK"]'];
//await page.waitForTimeout(5000);
});

Then('I select ECAS_LTSS_PACE_Assessor role and click Go', async function (this: CustomWorld) {

const page = this.page!;
  await page.selectOption('#ctrlTopMenu1_ctrlChangeRoleAtRunTime1_lstRoles', '38');
 //await page.waitForTimeout(5000);
 await page.click('#ctrlTopMenu1_ctrlChangeRoleAtRunTime1_cmdChangeRole');
 //await page.click('#ctrlLeftMenu1_dlChapterData_ctl02_btnChapterButton');

});

Then('I clicked on the Members tab', async function (this: CustomWorld) {
  const page = this.page!;
  await page.click('input[value="Members"]');
});

Then('I click on file and Add New Consumer search', async function (this: CustomWorld) {
  const page = this.page!;

  // Step 1: click File and Add New Search + capture new page
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),   // ✅ listen for new tab
    (async () => {
      await page.click('#ctrlTopMenu1_Menu1_0');           // File
      await page.click('text=Add New Member Search');      // Add New
    })()
  ]);

  // Step 2: wait for new page to load
  await newPage.waitForLoadState();
  // ✅ Step 3: store in this (VERY IMPORTANT)
  this.newPage = newPage;
  // ✅ Step 4: use it
  
  await this.newPage.locator('#ctrlPageContainer1_ctl00_ucCont_ctl00_ucQB_QBGrid_ctl01_ctlHarmonyMasterControl_lblLastName')
    .fill('test123');
await this.newPage.waitForTimeout(5000);
   //await this.newPage.locator('#ctrlPageContainer1_ctl00_ucCont_ctl00_ucQB_QBGrid_ctl03_ctlHarmonyMasterControl_lblDOB').fill('01/01/1990');
await this.newPage.getByPlaceholder('MM/DD/YYYY').fill('01/01/2000');
   //await this.newPage.waitForTimeout(5000);
   await this.newPage.getByRole('button', { name: 'Search' }).click();
await this.newPage.getByRole('button', { name: 'Add New' }).click();
  await this.newPage.waitForTimeout(2000);
 
await expect(
  this.newPage.getByRole('heading', { name: 'Demographics', exact: true })
).toBeVisible();
await this.newPage.waitForTimeout(500);
});
