import { code, esc } from "../html.mjs";
import { page } from "../site.mjs";
import { jacket, jacketColors } from "../covers.mjs";
import { picture } from "../pictures.mjs";
import { plugins } from "../plugins.mjs";
import { scene } from "../scenes.mjs";
import { sentences } from "../sentences.mjs";
import { add } from "./shop.mjs";

const runs = { "linux-x86_64": "Linux on Intel and AMD", "linux-aarch64": "Linux on ARM, such as a Raspberry Pi", any: "Every computer that runs Apple" };
export const bytes = count => count < 1e5 ? `${Math.max(1, Math.round(count / 1e3))} KB` : `${(count / 1e6).toFixed(1)} MB`;

export const plugin = (p, { gate, list, key }) => {
  const entry = list.plugins.find(({ id }) => id === p.id), newest = entry?.versions[0], packages = Object.entries(newest?.packages ?? {});
  const sizes = packages.map(([, { bytes }]) => bytes), { back, ink } = jacketColors(p.id);
  const facts = newest ? [["Version", esc(newest.version)], ["Size", bytes(Math.max(...sizes))], ["Runs on", packages.map(([kind]) => esc(runs[kind] ?? kind)).join("; ")], ["Made by", esc(entry.maker || "Apothecary")], ["Price", "Nothing"]] : [["Made by", "Apothecary"], ["Price", "Nothing"]];
  const other = plugins[(plugins.indexOf(p) + 1) % plugins.length];
  return page({
    up: "../../", at: `plugins/${p.id}/`, field: back, gate, title: `${p.name}, a plugin for Apple`, about: p.short,
    body: `<main id="main"><section class="title" style="--ink-on:${ink}"><div class="wrap two"><div class="object big">${jacket(p.id, p.name)}</div><div><a class="up" href="../">All plugins</a><h1>${p.name}</h1><p>${p.text}</p><a class="btn" href="#install">${newest ? "Install it" : "When it comes"}</a></div></div></section>
<section class="shows"><div class="wrap">${p.scene ? scene(p.scene) : picture("../../", p.picture, `${p.name} in Apple`, { css: "shot" })}<ul class="gets">${p.gets.map(([what, how]) => `<li><h2>${what}</h2><p>${how}</p></li>`).join("")}</ul></div></section>
<section class="adding" id="install"><div class="wrap two"><div><h2>${newest ? "Install it" : "Not here yet"}</h2>${newest ? `<p>First add our plugins to your Apple, if you haven’t yet.</p>${add(key)}<h3>Then install ${p.name}</h3><p>In the Admin portal it is a button. In a terminal it is:</p>${code(`apple plugins install ${p.id}`)}` : `<p>${p.name} isn’t ready. It will be in our source, and here, when it is.</p>`}</div>
<div>${newest ? `<h2>What it may do</h2><p>Apple shows you this before it installs anything, and asks again if a new version wants more.</p><ul class="may">${sentences(entry).map(text => `<li>${esc(text)}</li>`).join("")}</ul>${entry.does.every(word => word === "theme") ? "" : `<p class="note">A plugin is a program with the same rights on your computer as Apple. Ours are signed, and your Apple takes nothing else from here.</p>`}` : ""}<dl class="facts">${facts.map(([what, is]) => `<div><dt>${what}</dt><dd>${is}</dd></div>`).join("")}</dl></div></div></section>
<nav class="next" aria-label="Next plugin" style="background:${jacketColors(other.id).back};color:${jacketColors(other.id).ink}"><a class="wrap" href="../${other.id}/"><span>Next on the shelf</span><b>${other.name}</b></a></nav></main>`,
  });
};
