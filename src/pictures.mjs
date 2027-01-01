// The pictures of the app in img/. One that isn't there yet is drawn, so that the site is whole without it.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { esc } from "./html.mjs";
import { root } from "./site.mjs";
import { books } from "./shelf.mjs";

const PHONE = [390, 844], WIDE = [1440, 900];
export const wanted = { home: WIDE, book: WIDE, reader: WIDE, manga: WIDE, listen: WIDE, discover: WIDE, admin: WIDE, "phone-home": PHONE, "phone-reader": PHONE, "phone-listen": PHONE };

/** Width and height of a webp file, from its first bytes. */
export function size(bytes) {
  const kind = bytes.toString("latin1", 12, 16);
  if (bytes.toString("latin1", 0, 4) !== "RIFF" || bytes.toString("latin1", 8, 12) !== "WEBP") throw new Error("it isn't a webp picture");
  if (kind === "VP8X") return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)];
  if (kind === "VP8L") { const bits = bytes.readUInt32LE(21); return [1 + (bits & 0x3fff), 1 + (bits >> 14 & 0x3fff)]; }
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
}

const bar = (x, y, w, h = 12, color = "#cdbdbb", r = h / 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
const book = (n, x, y, w) => { const b = books[n % books.length]; return `${bar(x, y, w, w * 1.5, b.back, 6)}${bar(x + w * .12, y + w * .16, w * .6, w * .09, b.ink, 2)}${bar(x + w * .12, y + w * .3, w * .4, w * .09, b.ink, 2)}${bar(x, y + w * 1.2, w, w * .06, b.tag ?? b.ink, 0)}`; };
const row = (n, from, x, y, w, gap) => Array.from({ length: n }, (_, k) => book(from + k, x + k * (w + gap), y, w) + bar(x + k * (w + gap), y + w * 1.5 + 14, w * .8, 9) + bar(x + k * (w + gap), y + w * 1.5 + 31, w * .5, 7, "#a08f8e")).join("");
const cards = (x, y, w, h, gap, across) => [["#d92638", "#ff7a45"], ["#0b6b5b", "#2aa876"], ["#8a3ffc", "#d6336c"]].map(([from, to], n) => { const X = x + (across ? n * (w + gap) : 0), Y = y + (across ? 0 : n * (h + gap)); return `<linearGradient id="c${n}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>${bar(X, Y, w, h, `url(#c${n})`, 24)}${bar(X + 22, Y + 26, w * .4, 14, "#fff")}${bar(X + 22, Y + 50, w * .28, 9, "#ffffffb0")}`; }).join("");
const rows = (n, x, y, w, high, folder) => Array.from({ length: n }, (_, k) => (folder ? `<path fill="#ff4b4b" d="M${x} ${y + k * high + 6}h14l5 6h21v24H${x}z"/>` : bar(x + 4, y + k * high + 8, 18, 18, "#ffffff30")) + bar(x + 60, y + k * high + 6, w * (.24 + k * 7 % 5 * .05), 11) + bar(x + 60, y + k * high + 26, w * .16, 8, "#a08f8e") + bar(x + w - 60, y + k * high + 14, 60, 10, "#a08f8e") + `<path stroke="#ffffff14" d="M${x} ${y + k * high + high - 10}h${w}"/>`).join("");
const text = (x, y, w, n, high, color) => Array.from({ length: n }, (_, k) => bar(x, y + k * high, k % 7 === 6 ? w * .55 : w, high * .36, color)).join("");
const player = y => `<path fill="#1d1416" d="M0 ${y}h1440v88H0z"/>${book(4, 24, y + 14, 40)}${bar(80, y + 28, 150)}${bar(80, y + 50, 90, 8, "#a08f8e")}<circle cx="720" cy="${y + 32}" r="20" fill="#fbf4f2"/>${bar(500, y + 66, 440, 5, "#ffffff30")}${bar(500, y + 66, 170, 5, "#ff4b4b")}`;
const leaves = (x, y, w, h) => [0, 1].map(n => `${bar(x + n * (w + 2), y, w, h, "#f7f3ef", 0)}${[[14, 14, .9, .36], [14, .4, .42, .28], [.5, .4, .42, .28], [14, .7, .9, .26]].map(([a, b, c, d]) => `<path fill="none" stroke="#120c0d" stroke-width="3" d="M${x + n * (w + 2) + (a < 1 ? a * w : a)} ${y + (b < 1 ? b * h : b)}h${c * w}v${d * h}h${-c * w}z"/>`).join("")}`).join("");
const side = `<path fill="#0e090a" d="M0 0h220v900H0z"/><path fill="#ff4b4b" d="M39 36c-6-6-18-4-18 8 0 10 8 18 18 15zM41 36c6-6 18-4 18 8 0 10-8 18-18 15z"/>${bar(70, 40, 70, 14, "#fbf4f2")}${[0, 1, 2, 3].map(n => bar(24, 104 + n * 42, [60, 74, 66, 84][n], 12, n ? "#a08f8e" : "#ff4b4b")).join("")}<path stroke="#ffffff14" d="M24 282h172"/>${[0, 1, 2, 3, 4].map(n => book(n + 8, 24, 322 + n * 64, 32) + bar(70, 332 + n * 64, 96, 9) + bar(70, 350 + n * 64, 60, 7, "#a08f8e")).join("")}`;
const drawn = {
  home: `${side}${bar(260, 44, 330, 30, "#fbf4f2", 8)}${cards(260, 108, 364, 200, 24, true)}${row(7, 0, 260, 380, 138, 28)}${row(7, 7, 260, 690, 138, 28)}`,
  book: `<path fill="#0d3b40" d="M0 0h1440v900H0z"/>${side}${book(2, 280, 90, 260)}${bar(590, 190, 520, 50, "#fbf4f2", 10)}${bar(590, 264, 240, 16)}${bar(590, 318, 150, 52, "#ff4b4b")}<circle cx="776" cy="344" r="22" fill="#ffffff24"/><circle cx="834" cy="344" r="22" fill="#ffffff24"/>${rows(6, 280, 540, 1080, 58)}`,
  reader: `<path fill="#fbf4f2" d="M0 0h1440v900H0z"/>${bar(250, 90, 210, 26, "#21161a", 6)}${text(250, 160, 420, 22, 30, "#cdbdbb")}${text(770, 96, 420, 24, 30, "#cdbdbb")}${bar(0, 894, 420, 6, "#d92638", 0)}`,
  manga: leaves(190, 40, 528, 820),
  listen: `<path fill="#3a1c10" d="M0 0h1440v900H0z"/>${side}${book(4, 420, 130, 320)}${bar(800, 250, 380, 40, "#fbf4f2", 8)}${bar(800, 314, 200, 14)}${rows(5, 800, 380, 520, 56)}${player(812)}`,
  discover: `${side}${bar(260, 44, 240, 30, "#fbf4f2", 8)}${row(7, 5, 260, 120, 138, 28)}${row(7, 12, 260, 400, 138, 28)}${row(7, 19, 260, 680, 138, 28)}`,
  admin: `${side}${bar(260, 44, 300, 30, "#fbf4f2", 8)}${bar(260, 108, 420, 12)}${rows(8, 260, 176, 1100, 72, true)}`,
  "phone-home": `${bar(20, 64, 210, 24, "#fbf4f2", 6)}${cards(20, 112, 350, 128, 14, false)}${row(3, 3, 20, 560, 108, 16)}<path fill="#0e090a" d="M0 772h390v72H0z"/>${[70, 180, 290].map((x, n) => bar(x, 798, 26, 20, n ? "#a08f8e" : "#ff4b4b", 6)).join("")}`,
  "phone-reader": `<path fill="#fbf4f2" d="M0 0h390v844H0z"/>${bar(34, 84, 130, 20, "#21161a", 5)}${text(34, 136, 322, 20, 31, "#cdbdbb")}${bar(0, 838, 120, 6, "#d92638", 0)}`,
  "phone-listen": `<path fill="#3a1c10" d="M0 0h390v844H0z"/>${book(4, 85, 90, 220)}${bar(34, 470, 260, 24, "#fbf4f2", 6)}${bar(34, 508, 150, 12)}${bar(34, 570, 322, 5, "#ffffff30")}${bar(34, 570, 130, 5, "#ff4b4b")}<circle cx="195" cy="668" r="38" fill="#fbf4f2"/><circle cx="92" cy="668" r="22" fill="#ffffff24"/><circle cx="298" cy="668" r="22" fill="#ffffff24"/>`,
};
const placeholder = name => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wanted[name].join(" ")}" width="${wanted[name][0]}" height="${wanted[name][1]}"><path fill="#120c0d" d="M0 0h${wanted[name][0]}v${wanted[name][1]}H0z"/>${drawn[name]}</svg>`;

/** Every picture once: where it is, how large, and what has to be drawn. */
export const pictures = Object.fromEntries(Object.keys(wanted).map(name => {
  const file = `img/${name}.webp`, path = join(root, file);
  if (!existsSync(path)) return [name, { file: `img/${name}.svg`, size: wanted[name], drawn: placeholder(name) }];
  try { return [name, { file, size: size(readFileSync(path)) }]; } catch (error) { throw new Error(`${file} can't be used: ${error.message}`); }
}));
export const picture = (up, name, alt, { css = "", now = false } = {}) => {
  const { file, size: [w, h] } = pictures[name];
  return `<img src="${up}${file}" alt="${esc(alt)}" width="${w}" height="${h}"${css ? ` class="${css}"` : ""}${now ? "" : ' loading="lazy"'}>`;
};
