// Pictures of every page at two sizes, to look at: `node scripts/look.mjs OUT [PAGE …]`. Needs a checkout of Apple beside this one.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { launch } from "../../apple/scripts/browser.mjs";
import { plugins } from "../src/plugins.mjs";
import { serve } from "./serve.mjs";

const [out, ...only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const all = { start: "", plugins: "plugins/", ...Object.fromEntries(plugins.map(({ id }) => [id, `plugins/${id}/`])), credits: "credits/", developers: "developers/", lost: "nowhere" };
const site = await serve(), browser = await launch();
for (const [size, width, height] of [["wide", 1440, 900], ["phone", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  page.on("console", message => { if (message.type() === "error" && !/404/.test(message.text())) console.log(size, message.text()); });
  page.on("pageerror", error => console.log(size, String(error)));
  for (const [name, at] of Object.entries(all).filter(([name]) => !only.length || only.includes(name))) {
    await page.goto(site.address + at);
    await page.waitForTimeout(name === "start" ? 2300 : 300);
    await page.screenshot({ path: join(out, `${name}-${size}-top.png`) });
    // Pictures further down are loaded when somebody comes near them.
    await page.evaluate(async () => { for (const image of document.images) { image.loading = "eager"; await image.decode().catch(() => {}); } });
    await page.screenshot({ path: join(out, `${name}-${size}.png`), fullPage: true });
    const wider = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (wider > 0) console.log(`${name} is ${wider} pixels too wide on ${size}`);
  }
}
await browser.close();
site.close();
