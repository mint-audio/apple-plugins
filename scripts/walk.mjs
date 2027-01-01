// Uses the site like a visitor, in a real browser: `node scripts/walk.mjs`. Needs a checkout of Apple beside this one.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { launch } from "../../apple/scripts/browser.mjs";
import { plugins } from "../src/plugins.mjs";
import { root } from "../src/site.mjs";
import { serve } from "./serve.mjs";
import { signed } from "./signed.mjs";

const folder = mkdtempSync(join(process.env.APPLE_SITE_TMP ?? tmpdir(), "apple-walk-")), password = "a long password for walking";
signed(join(folder, "signed"));
execFileSync(process.execPath, [join(root, "gate.mjs"), join(folder, "gate.json")], { input: JSON.stringify({ password, address: "https://plugins.example.org/x/", key: "0000 1111 2222 3333 4444 5555 6666 7777" }) });
execFileSync(process.execPath, [join(root, "build.mjs"), join(folder, "signed"), join(folder, "dist"), join(folder, "gate.json")]);
const site = await serve(join(folder, "dist")), browser = await launch(), trouble = [];
const visit = async (at, options) => {
  const page = await browser.newPage(options);
  page.on("pageerror", error => trouble.push(String(error)));
  page.on("console", message => { if (message.type() === "error") trouble.push(message.text()); });
  page.on("request", request => { if (!request.url().startsWith(site.address) && !request.url().startsWith("data:")) trouble.push(`asks for ${request.url()}`); });
  await page.goto(site.address + at);
  return page;
};
const until = (page, what, ...rest) => page.waitForFunction(what, ...rest, { timeout: 5000 });
const say = text => console.log(`ok  ${text}`);

try {
  for (const [name, viewport, seen] of [["wide", { width: 1440, height: 900 }, 2], ["phone", { width: 390, height: 844 }, 1]]) {
    const page = await visit("", { viewport, hasTouch: seen === 1 });
    const turn = page.locator(".turn p"), text = page.locator(".text");
    const pages = async () => (await turn.textContent()).match(/\d+/g).map(Number);
    await page.locator("#read").scrollIntoViewIfNeeded();
    await until(page, () => /of \d/.test(document.querySelector(".turn p").textContent));
    const [, first] = await pages();
    for (let n = 1; n < first; n++) await page.getByRole("button", { name: "Next page" }).click();
    assert.deepEqual(await pages(), [first, first]);
    await until(page, () => { const text = document.querySelector(".text"), link = text.querySelector(".on").getBoundingClientRect(), box = text.getBoundingClientRect(); return link.left >= box.left - 1 && link.right <= box.right + 1; });
    assert.ok(await page.getByRole("button", { name: "Next page" }).isDisabled());
    await text.focus(); await page.keyboard.press("ArrowLeft");
    assert.equal((await pages())[0], first - 1);
    await page.getByRole("slider", { name: "Size" }).fill("30");
    await until(page, first => +document.querySelector(".turn p").textContent.match(/\d+$/)[0] > first, first);
    await page.getByRole("radio", { name: "Night" }).check();
    await until(page, () => getComputedStyle(document.querySelector(".read")).backgroundColor === "rgb(18, 12, 13)");
    await page.getByRole("radio", { name: "Figtree" }).check();
    assert.match(await text.evaluate(element => getComputedStyle(element).fontFamily), /^Figtree/);
    // No line of text may be cut off at the edge of a page.
    assert.ok(await text.evaluate(element => [...element.querySelectorAll("p")].every(p => [...p.getClientRects()].every(box => box.bottom <= element.getBoundingClientRect().bottom + 1))));
    say(`${name}: the page turns, grows and changes its paper`);

    await page.getByRole("button", { name: "Hear how the page goes on" }).click();
    await until(page, () => document.querySelector("audio").currentTime > .3);
    await page.evaluate(() => { document.querySelector("audio").currentTime = 26; });
    await until(page, () => document.querySelector(".said .now").textContent.startsWith("I took refuge") && document.querySelectorAll(".wave .done").length > 50);
    await page.getByRole("button", { name: "Stop" }).click();
    assert.ok(await page.evaluate(() => document.querySelector("audio").paused));
    say(`${name}: the sound plays, and its lines follow`);

    const under = page.locator(".under p"), leaves = page.locator(".leaves"), on = page.getByRole("button", { name: "Go on, to the left" });
    assert.match(await under.textContent(), seen === 2 ? /Pages 1 and 2 of 4/ : /Page 1 of 4/);
    assert.ok(await page.evaluate(() => { const all = [...document.querySelectorAll(".leaf")].map(leaf => leaf.getBoundingClientRect().left); return all[0] > all[1] && all[1] > all[2]; }), "the first page is on the right");
    await on.click();
    await until(page, seen => document.querySelector(".under p").textContent.includes(seen === 2 ? "3 and 4" : "Page 2"), seen);
    await leaves.focus(); await page.keyboard.press("ArrowRight");
    await until(page, () => /1/.test(document.querySelector(".under p").textContent.split("of")[0]));
    await page.getByLabel("Show the order").check();
    assert.ok(await page.locator(".order").first().isVisible());
    say(`${name}: the manga goes from right to left`);
    await page.close();
  }

  const shop = await visit("plugins/", {});
  await shop.getByRole("searchbox").fill("COMICS manga");
  assert.deepEqual(await shop.locator(".list li:visible h2").allTextContents(), [plugins.find(({ id }) => id === "free-comics").name]);
  await shop.getByRole("searchbox").fill("zzz");
  assert.ok(await shop.locator("#none").isVisible());
  say("the shop finds what somebody looks for, and says when there is nothing");

  const gate = await visit("developers/", {});
  await gate.getByLabel("Password").fill("not the password at all");
  await gate.getByRole("button", { name: "Open" }).click();
  await until(gate, () => document.querySelector("#said").textContent.includes("doesn’t fit"));
  assert.ok(!await gate.locator("#open").isVisible());
  await gate.getByLabel("Password").fill(password);
  await gate.getByRole("button", { name: "Open" }).click();
  await gate.locator("#open").waitFor({ state: "visible" });
  assert.deepEqual((await gate.locator("#open code").allTextContents()).slice(0, 2), ["apple source add 'https://plugins.example.org/x/'", "https://plugins.example.org/x/"]);
  say("the password opens the page for developers");

  const plain = await visit("", { javaScriptEnabled: false });
  assert.ok(await plain.getByText("I beheld the wretch—the miserable monster").isVisible() && await plain.getByText("so miserably given life").isVisible());
  assert.ok(!await plain.locator(".turn").isVisible() && !await plain.locator(".under").isVisible());
  say("without JavaScript all of the text is there, and no button that does nothing");

  const calm = await visit("", { reducedMotion: "reduce" });
  assert.equal(await calm.evaluate(() => document.getAnimations().length), 0);
  say("with less motion nothing moves");
  assert.deepEqual(trouble, []);
} finally {
  await browser.close();
  site.close();
  rmSync(folder, { recursive: true, force: true });
}
