import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

// ✅ 60 seconds for UI hooks (browser launch can take time)
setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
  await this.start();
});

After(async function (this: CustomWorld) {
  await this.stop();
});