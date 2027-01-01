// The smaller pages: for developers, credits, and the one for what isn't there.
import { code, esc } from "../html.mjs";
import { books } from "../shelf.mjs";
import { ADDRESS, page } from "../site.mjs";
import { credits as sources } from "../credits.mjs";

export const developers = gate => page({
  up: "../", at: "developers/", field: "#17363f", gate, hidden: true, scripts: ["developers.js"], title: "For Apple’s developers", about: "Plugins in development, for people with the password.",
  body: `<main id="main" class="wrap text-page"><h1>For developers</h1><p class="lead">Plugins that we are still working on. Ask us for the password.</p>
<form id="gate" class="row" data-locked="${esc(JSON.stringify(gate))}"><input id="password" name="password" type="password" required autocomplete="current-password" placeholder="Password" aria-label="Password" aria-describedby="said"><button class="btn">Open</button></form><p class="note" id="said" role="status"></p><noscript><p>This page needs JavaScript, because your browser does the unlocking. The password is sent nowhere.</p></noscript>
<div id="open" hidden><h2 tabindex="-1">Add them to your Apple</h2><p>Run this once on the computer that runs Apple, or paste the address in the Admin portal, under Plugins:</p>${code("-")}${code("-")}<p>Apple shows a key. It has to be <b class="key" id="key"></b>.</p><h3>Then see what there is, and install one by its id</h3>${code("apple plugins\napple plugins install ID")}<p class="note">The address has your access in it, so please don’t pass it on.</p></div></main>`,
});

const link = ({ text, href }) => href ? `<a href="${esc(href)}">${esc(text)}</a>` : esc(text);
export const credits = gate => page({
  up: "../", at: "credits/", field: "#17363f", gate, title: "Credits", about: "Where everything on this site comes from: the books, the recording, the drawings and the fonts.",
  body: `<main id="main" class="wrap text-page"><h1>Credits</h1><p class="lead">Apple is part of Apothecary. It has nothing to do with Apple Inc.</p>
<dl class="credits">${sources.map(({ what, parts }) => `<div><dt>${esc(what)}</dt>${parts.map(part => `<dd>${[part].flat().map(piece => typeof piece === "string" ? esc(piece) : link(piece)).join("")}</dd>`).join("")}</div>`).join("")}
<div><dt>The books on the shelves</dt><dd>All of them are in the public domain. Their covers and spines were drawn for this site, and each is about as thick as the book is long.</dd><dd class="many">${[...books].sort((a, b) => a.title.localeCompare(b.title)).map(b => `<span>${esc(b.title)}, ${esc(b.by)}${b.year ? `, ${b.year}` : ""}</span>`).join("")}</dd></div></dl></main>`,
});
export const lost = gate => page({
  up: new URL(ADDRESS).pathname, at: "404.html", field: "#17363f", gate, hidden: true, title: "Not on this shelf", about: "There is no page here.",
  body: `<main id="main" class="wrap text-page lost"><h1>Not on this shelf</h1><p class="lead">There is no page at this address. It may have moved, or it was never here.</p><a class="btn" href="${new URL(ADDRESS).pathname}">To the start</a><div class="gap" aria-hidden="true">${"<i></i>".repeat(5)}<b></b>${"<i></i>".repeat(4)}</div></main>`,
});
