// Builds the site and puts the signed plugins beside it, all into dist/: `node build.mjs SIGNED_FOLDER [OUT [DEVELOPERS_JSON]]`.
// It needs only Node.js 22. Nothing on the site loads from anywhere else, and it counts nobody.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash, createPublicKey, verify } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { ADDRESS, OPEN, root } from "./src/site.mjs";
import { pictures } from "./src/pictures.mjs";
import { plugins } from "./src/plugins.mjs";
import { start } from "./src/pages/start.mjs";
import { shop } from "./src/pages/shop.mjs";
import { plugin } from "./src/pages/plugin.mjs";
import { credits, developers, lost } from "./src/pages/rest.mjs";

const LIST = "apple-source.json", [signed, to, locked] = process.argv.slice(2), out = to ? resolve(to) : join(root, "dist");
if (!signed) throw new Error("Say where the signed plugins are: node build.mjs FOLDER");
if (root.startsWith(out)) throw new Error("The site can't be built over its own sources");
const sha = data => createHash("sha256").update(data).digest("hex");

const bytes = await readFile(join(signed, LIST)), list = JSON.parse(bytes);
if (list.format !== 1) throw new Error(`${LIST} has format ${list.format}, and this site knows only format 1`);
const raw = Buffer.from(list.key, "base64"), der = Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), raw]);
const signature = Buffer.from((await readFile(join(signed, `${LIST}.sig`), "utf8")).replace(/\s/g, ""), "base64");
if (!verify(null, bytes, createPublicKey({ key: der, format: "der", type: "spki" }), signature)) throw new Error(`The signature doesn't belong to ${LIST}. Run apple source build again`);
/** What people compare: the first half of the key's SHA-256, as Apple shows it. */
const key = sha(raw).slice(0, 32).match(/.{4}/g).join(" ");

// The page for developers is only there while there is something locked to show: see gate.mjs.
const gate = await readFile(locked ?? join(root, "developers.json"), "utf8").then(JSON.parse, error => { if (error.code === "ENOENT") return null; throw error; });

await rm(out, { recursive: true, force: true });
const write = async (at, data) => { const file = join(out, at); await mkdir(dirname(file), { recursive: true }); await writeFile(file, data); };
for (const what of ["fonts", "sound", "img", "site.css", "site.js", "start.js", ...(gate ? ["developers.js"] : [])]) await cp(join(root, what), join(out, what), { recursive: true });
for (const { file, drawn } of Object.values(pictures)) if (drawn) await write(file, drawn);

// The source that servers read. Every file has to be the one that was signed.
await write(LIST, bytes);
await cp(join(signed, `${LIST}.sig`), join(out, `${LIST}.sig`));
for (const { icon, versions } of list.plugins) {
  if (icon) await write(icon, await readFile(join(signed, icon)));
  for (const { packages } of versions) for (const { file, bytes: length, sha256 } of Object.values(packages)) {
    const data = await readFile(join(signed, file));
    if (data.length !== length || sha(data) !== sha256) throw new Error(`${file} isn't the one that was signed`);
    await write(file, data);
  }
}

const pages = [["index.html", start(gate)], ["plugins/index.html", shop({ gate, list, key })], ...plugins.map(p => [`plugins/${p.id}/index.html`, plugin(p, { gate, list, key })]), ["credits/index.html", credits(gate)], ["404.html", lost(gate)], ...(gate ? [["developers/index.html", developers(gate)]] : [])];
for (const [at, text] of pages) await write(at, text);
await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(([, text]) => !text.includes("noindex")).map(([at]) => `<url><loc>${ADDRESS}${at.replace("index.html", "")}</loc></url>`).join("")}</urlset>`);
await write(".nojekyll", "");

const drawn = Object.entries(pictures).filter(([, { drawn }]) => drawn).map(([name]) => `img/${name}.webp`), unsaid = list.plugins.filter(({ id }) => !plugins.some(p => p.id === id)).map(({ id }) => id), missing = plugins.filter(({ id }) => !list.plugins.some(p => p.id === id)).map(({ id }) => id);
console.log(`${pages.length} pages and ${list.plugins.length} plugins are in ${out}`);
if (drawn.length) console.log(`Drawn for now, because the picture is missing: ${drawn.join(", ")}`);
if (missing.length) console.log(`On the site, but not in the signed list: ${missing.join(", ")}`);
if (unsaid.length) console.log(`In the signed list, but without a page (src/plugins.mjs): ${unsaid.join(", ")}`);
console.log(`The key of the source is ${key}. ${OPEN ? "The site shows how to install Apple." : "The site says that Apple can't be downloaded yet (OPEN in src/site.mjs)."}${gate ? "" : " There is no developers.json, so there is no page for developers."}`);
