import "dotenv/config";
import { setWorldConstructor, World } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium, Page } from "playwright";

export class CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  loginUrl = process.env.LOGIN_URL || "";
  harmonyUrl = process.env.HARMONY_URL || "";
  userId = process.env.USER_ID || "";
  password = process.env.PASSWORD || "";

  async start() {
    // ✅ Fail fast with a clear message (so it never tries to goto "")
    if (!this.loginUrl) throw new Error("LOGIN_URL is missing. Check .env in project root.");
    if (!this.harmonyUrl) throw new Error("HARMONY_URL is missing. Check .env in project root.");
    if (!this.userId) throw new Error("USER_ID is missing. Check .env in project root.");
    if (!this.password) throw new Error("PASSWORD is missing. Check .env in project root.");

    const headless = process.env.HEADLESS !== "false";
    this.browser = await chromium.launch({ headless });
    this.context = await this.browser.newContext({ ignoreHTTPSErrors: true });
    this.page = await this.context.newPage();
  }

  async stop() {
    await this.page?.close().catch(() => {});
    await this.context?.close().catch(() => {});
    await this.browser?.close().catch(() => {});
  }
}

setWorldConstructor(CustomWorld);