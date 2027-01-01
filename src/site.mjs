// What holds for the whole site, and the frame around every page.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { esc } from "./html.mjs";

/** Turn this on when Apple's repository is public. Then the site shows how to install it, and links to its guides. */
export const OPEN = false;
export const ADDRESS = "https://mint-audio.github.io/apple-plugins/";
export const APPLE = "https://github.com/mint-audio/apple", DOCS = `${APPLE}/blob/main/docs`, THIS = "https://github.com/mint-audio/apple-plugins";
export const INSTALL = `git clone ${APPLE}\ncd apple\nscripts/install.sh`;

export const root = join(import.meta.dirname, "..");
const stamp = file => createHash("sha256").update(readFileSync(join(root, file))).digest("hex").slice(0, 8);
const style = stamp("site.css"), script = stamp("site.js");
// The browser itself makes sure that nothing is loaded from elsewhere.
const POLICY = "default-src 'none'; img-src 'self' data:; media-src 'self'; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; form-action 'none'; base-uri 'none'";

/** `up` is the way from a page to the start, so that the site works at any address. */
export function page({ up, at, title, about, field, ink = "#fbf4f2", body, gate, scripts = [], hidden = false }) {
  const link = (to, text, css = "") => `<a href="${to}"${css ? ` class="${css}"` : ""}${at !== "" && to === up + at ? ' aria-current="page"' : ""}>${text}</a>`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${POLICY}">
<title>${esc(title)}</title><meta name="description" content="${esc(about)}">${hidden ? '<meta name="robots" content="noindex">' : ""}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}"><meta property="og:image" content="${ADDRESS}img/share.png"><meta property="og:url" content="${ADDRESS}${at}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${ADDRESS}${at}"><link rel="icon" href="${up}img/apple.svg"><meta name="theme-color" content="${field}">
<link rel="preload" href="${up}fonts/literata.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${up}fonts/figtree.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}site.css?${style}"></head>
<body style="--field:${field};--on-field:${ink}"><a class="skip" href="#main">Skip to the page</a>
<header><nav class="wrap" aria-label="Main"><a class="logo" href="${up || "./"}"><img src="${up}img/apple.svg" alt="" width="36" height="36">Apple</a>${link(`${up}plugins/`, "Plugins")}${link(`${up}#install`, "Install")}${OPEN ? link(`${DOCS}/README.md`, "Docs", "wide") + link(APPLE, "GitHub", "wide") : ""}</nav></header>
${body}
<footer><div class="wrap"><p><b>Apple is part of Apothecary.</b> It has nothing to do with Apple Inc.</p><nav aria-label="More">${link(`${up}plugins/`, "Plugins")}${OPEN ? link(`${DOCS}/README.md`, "Docs") : ""}${link("https://mint-audio.github.io/mint-plugins/", "Mint, for music")}${link(`${up}credits/`, "Credits")}${link(THIS, "This site’s code")}${gate ? link(`${up}developers/`, "For developers") : ""}</nav></div></footer>
<script src="${up}site.js?${script}" defer></script>${scripts.map(file => `<script src="${up}${file}?${stamp(file)}" defer></script>`).join("")}</body></html>
`;
}
