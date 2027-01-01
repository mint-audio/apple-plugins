// `node --test`. Builds the site from stand-ins for the plugins into a folder of its own.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { OPEN, root } from "../src/site.mjs";
import { plugins } from "../src/plugins.mjs";
import { shown } from "../src/key.mjs";
import { sentences } from "../src/sentences.mjs";
import { size } from "../src/pictures.mjs";
import { heard, here, parts } from "../src/passage.mjs";
import { signed } from "../scripts/signed.mjs";

const PASSWORD = "a long password for tests", ADDRESS = "https://plugins.example.org/some/where/", KEY = "0000 1111 2222 3333 4444 5555 6666 7777";
let folder, out, files;
const build = (from, to, gate = join(folder, "none.json")) => spawnSync(process.execPath, [join(root, "build.mjs"), from, to, gate], { encoding: "utf8" });
const walk = at => readdirSync(at, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(join(at, entry.name)) : [join(at, entry.name)]);
const html = () => files.filter(file => file.endsWith(".html")).map(file => [file.slice(out.length + 1), readFileSync(file, "utf8")]);

before(() => {
  folder = mkdtempSync(join(process.env.APPLE_SITE_TMP ?? tmpdir(), "apple-site-"));
  out = join(folder, "dist");
  signed(join(folder, "signed"));
  execFileSync(process.execPath, [join(root, "gate.mjs"), join(folder, "developers.json")], { input: JSON.stringify({ password: PASSWORD, address: ADDRESS, key: KEY }) });
  const built = build(join(folder, "signed"), out, join(folder, "developers.json"));
  assert.equal(built.status, 0, built.stderr);
  files = walk(out);
});
after(() => rmSync(folder, { recursive: true, force: true }));

test("every link and file on a page is there", () => {
  for (const [at, text] of html()) {
    for (const [, to] of text.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (/^(https:|data:)/.test(to)) continue;
      const [path, hash] = to.replace(/\?[^#]*/, "").split("#");
      const file = path.startsWith("/") ? join(out, path.replace("/apple-plugins/", "")) : join(out, dirname(at), path || (at.endsWith("index.html") ? "." : at));
      const target = existsSync(join(file, "index.html")) ? join(file, "index.html") : file;
      assert.ok(existsSync(target), `${at} leads to ${to}`);
      if (hash) assert.match(readFileSync(path ? target : join(out, at), "utf8"), new RegExp(`id="${hash}"`), `${at} leads to ${to}`);
    }
  }
});

test("nothing is loaded from elsewhere, and no id is there twice", () => {
  for (const [at, text] of html()) {
    for (const [tag] of text.matchAll(/<(?:img|script|source|audio|iframe|link)\b[^>]*>/g)) if (!/rel="canonical"/.test(tag)) assert.doesNotMatch(tag, /(?:src|href|srcset)="(?:https?:)?\/\//, `${at}: ${tag}`);
    const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, at);
    for (const [tag] of text.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /\salt="/, `${at}: ${tag}`);
    assert.match(text, /It has nothing to do with Apple Inc\./, at);
  }
  for (const file of files.filter(file => file.endsWith(".css"))) assert.doesNotMatch(readFileSync(file, "utf8"), /url\(\s*["']?(?:https?:)?\/\//);
});

test("each plugin has a page with its version, size and commands", () => {
  for (const { id } of plugins) {
    const text = readFileSync(join(out, "plugins", id, "index.html"), "utf8");
    assert.match(text, /1\.0\.0/);
    assert.match(text, /60 KB/);
    assert.ok(text.includes("apple source add https://mint-audio.github.io/apple-plugins/") && text.includes(`apple plugins install ${id}`), id);
  }
});

test("one that isn't in the signed list has no commands", () => {
  const few = join(folder, "few"), to = join(folder, "few-dist");
  signed(few, { ids: ["free-books"] });
  const built = build(few, to);
  assert.equal(built.status, 0, built.stderr);
  assert.match(built.stdout, /not in the signed list: .*dictionary/);
  const text = readFileSync(join(to, "plugins/dictionary/index.html"), "utf8");
  assert.match(text, /Not here yet/);
  assert.doesNotMatch(text, /apple plugins install/);
  assert.ok(!existsSync(join(to, "developers")) && !readFileSync(join(to, "index.html"), "utf8").includes("For developers"), "no developers.json, no page for them");
});

test("what was changed after signing is refused", () => {
  const bad = join(folder, "bad"), [{ versions }] = signed(bad).plugins, { file } = versions[0].packages["linux-x86_64"];
  const good = readFileSync(join(bad, file));
  writeFileSync(join(bad, file), Buffer.concat([good.subarray(1), good.subarray(0, 1)]));
  assert.match(build(bad, join(folder, "x")).stderr, /isn't the one that was signed/);
  writeFileSync(join(bad, file), good);
  const list = readFileSync(join(bad, "apple-source.json"), "utf8");
  writeFileSync(join(bad, "apple-source.json"), list.replace("1.0.0", "1.0.1"));
  assert.match(build(bad, join(folder, "x")).stderr, /signature doesn't belong/);
});

test("the password opens the page for developers, and is nowhere on the site", async () => {
  for (const file of files) { const data = readFileSync(file); for (const secret of [PASSWORD, ADDRESS, KEY]) assert.ok(!data.includes(secret), `${file} has ${secret}`); }
  const gate = JSON.parse(/data-locked="([^"]+)"/.exec(readFileSync(join(out, "developers/index.html"), "utf8"))[1].replaceAll("&quot;", '"'));
  const bytes = text => Buffer.from(text, "base64");
  const unlock = async password => {
    const from = await crypto.subtle.importKey("raw", Buffer.from(password), "PBKDF2", false, ["deriveKey"]);
    const lock = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(gate.salt), iterations: gate.rounds }, from, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    return JSON.parse(Buffer.from(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(gate.iv) }, lock, bytes(gate.locked))).toString());
  };
  assert.deepEqual(await unlock(PASSWORD), { address: ADDRESS, key: KEY });
  await assert.rejects(unlock("another password of some length"));
  assert.ok(!readFileSync(join(out, "sitemap.xml"), "utf8").includes("developers"));
  const weak = spawnSync(process.execPath, [join(root, "gate.mjs"), join(folder, "weak.json")], { input: JSON.stringify({ password: "short", address: ADDRESS, key: KEY }), encoding: "utf8" });
  assert.match(weak.stderr, /20 characters/);
});

test("a key is shown as Apple shows it", () => {
  // The form of SHA-256 over 32 zero bytes, as `fingerprint` in Apple's services/source-rs gives it.
  assert.equal(shown(Buffer.alloc(32).toString("base64")), "6668 7aad f862 bd77 6c8f c18b 8e9f 8e20");
  assert.equal(shown(KEY), KEY);
  assert.throws(() => shown("0000 1111"), /eight groups of four/);
});

test("while Apple is private, nothing leads to its repository", { skip: OPEN }, () => {
  for (const [at, text] of html()) assert.doesNotMatch(text, /github\.com\/mint-audio\/apple(?!-plugins)/, at);
  assert.match(readFileSync(join(out, "index.html"), "utf8"), /You can’t download Apple today/);
});

test("a permission never goes unsaid", () => {
  const plugin = { id: "demo", does: ["catalog", "action"], actions: [{ on: ["selection", "book"] }], hosts: ["a.example", "b.example"], knows: ["places"], may: ["files"], versions: [] };
  assert.deepEqual(sentences(plugin), [
    "Brings books into Discover and the search.", "Adds entries to the menu of selected text, and then sees that text.", "Adds entries to the menu of a book.",
    "Sees where you are in your books.", "Reads the file of a book when you use one of its entries there.", "Connects to a.example and b.example.",
  ]);
  assert.throws(() => sentences({ ...plugin, knows: ["everything"] }), /no sentence for "everything"/);
  assert.deepEqual(sentences({ ...plugin, knows: ["everything"], says: ["Sees everything."] }), ["Sees everything."]);
  assert.ok(!sentences({ ...plugin, hosts: undefined }).some(text => text.includes("onnects")), "a list without hosts isn't a promise");
});

test("the size of a picture comes from its first bytes", () => {
  const head = kind => { const bytes = Buffer.alloc(40); bytes.write("RIFF", 0, "latin1"); bytes.write(`WEBP${kind}`, 8, "latin1"); return bytes; };
  const lossy = head("VP8 "); lossy.writeUInt16LE(1440, 26); lossy.writeUInt16LE(900, 28);
  const large = head("VP8X"); large.writeUIntLE(779, 24, 3); large.writeUIntLE(1687, 27, 3);
  const exact = head("VP8L"); exact.writeUInt32LE((390 - 1) | (844 - 1) << 14, 21);
  assert.deepEqual([lossy, large, exact].map(size), [[1440, 900], [780, 1688], [390, 844]]);
  assert.throws(() => size(Buffer.from("GIF89a".padEnd(40))), /webp/);
});

test("the recording and its lines fit together", () => {
  assert.equal(heard[0][0], 0);
  assert.ok(heard.every(([from], n) => n === 0 || from > heard[n - 1][0]) && heard.at(-1)[0] < 46);
  assert.ok(here[1] < parts[here[0]]);
});
