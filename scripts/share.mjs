// Makes img/share.png, which other sites show beside a link: `node scripts/share.mjs`, after a build, and then build again.
import { join } from "node:path";
import { launch } from "../../apple/scripts/browser.mjs";
import { root } from "../src/site.mjs";
import { serve } from "./serve.mjs";

const site = await serve(), browser = await launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.goto(site.address);
await page.evaluate(() => { for (const link of document.querySelectorAll("header nav a:not(.logo),.intro .row")) link.style.display = "none"; return document.fonts.ready; });
await page.waitForTimeout(300);
await page.screenshot({ path: join(root, "img/share.png") });
await browser.close();
site.close();
