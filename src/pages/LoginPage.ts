import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  // Try common login locators. Update with actual IDs if needed.
  private username = this.page.locator(
    'input[name="UserName"], input#UserName, input[name="username"], input#username, input[type="text"]'
  );
  private password = this.page.locator(
    'input[name="Password"], input#Password, input[name="password"], input#password, input[type="password"]'
  );
  private loginBtn = this.page.locator(
    'input[type="submit"], button:has-text("Login"), button:has-text("Sign in"), button:has-text("Log in")'
  );

  constructor(page: Page) {
    super(page);
  }

  async open(loginUrl: string) {
    await this.page.goto(loginUrl, { waitUntil: "domcontentloaded" });
    await expect(this.page).toHaveURL(/Login\.aspx/i);
  }

  async login(userId: string, pwd: string) {
    await this.username.first().waitFor({ state: "visible", timeout: 15000 });
    await this.username.first().fill(userId);
    await this.password.first().fill(pwd);

    await Promise.all([
      this.page.waitForLoadState("networkidle").catch(() => {}),
      this.loginBtn.first().click()
    ]);
  }

  async openHarmony(harmonyUrl: string) {
    await this.page.goto(harmonyUrl, { waitUntil: "domcontentloaded" });
    await expect(this.page).toHaveURL(/Harmony\.aspx/i);
  }
  
async selectAssessorRole() {
    await this.page.click('text=ECAS_LTSS_PACE_Assessor');
}

  
}