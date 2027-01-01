import { code, esc } from "../html.mjs";
import { ADDRESS, DOCS, OPEN, page } from "../site.mjs";
import { jacket } from "../covers.mjs";
import { plugins } from "../plugins.mjs";

/** The two ways to add the source, the same on every page. */
export const add = key => `<h3>In the Admin portal</h3><p>Open Plugins, choose “Add a source” and paste this address:</p>${code(ADDRESS)}
<h3>Or in a terminal, on the computer that runs Apple</h3>${code(`apple source add ${ADDRESS}`)}
<p class="note">Either way, Apple shows a key before it agrees. It has to be <b class="key">${esc(key)}</b>.</p>`;

export const shop = ({ gate, list, key }) => page({
  up: "../", at: "plugins/", field: "#17363f", gate, title: "Plugins for Apple",
  about: "Free books, audiobooks and comics, a dictionary, themes and more for Apple, the library you run yourself.",
  body: `<main id="main"><section class="shop"><div class="wrap"><h1>Plugins</h1><p class="lead">Take one off the shelf. It works on every device of everybody in your library.</p><input id="find" type="search" placeholder="Find a plugin" aria-label="Find a plugin" autocomplete="off">
<ul class="list">${plugins.map(p => { const newest = list.plugins.find(({ id }) => id === p.id)?.versions[0]; return `<li data-words="${esc(p.for)}"><a href="${p.id}/"><span class="object">${jacket(p.id, p.name)}</span><span class="t"><h2>${esc(p.name)}</h2><span>${esc(p.short)}</span><small>${newest ? `Version ${esc(newest.version)}` : "Not here yet"}</small></span></a></li>`; }).join("")}</ul><p class="lead" id="none" role="status" hidden>There is no plugin by that name here.</p></div></section>
<section class="adding"><div class="wrap two"><div><h2>Add all of them to your Apple</h2><p class="lead">You do this once. Then our plugins are in your Admin portal, and you install the ones you like.</p></div><div>${add(key)}</div></div></section>
<section class="make"><div class="wrap two"><h2>Make your own</h2><div><p>A plugin is a small program beside Apple, in any language. It can bring books from somewhere, add a page, an entry in a menu or a theme, and hear what happens in Apple. Before anybody installs it, Apple says in sentences what it may do.</p><p>${OPEN ? `<a class="btn quiet" href="${DOCS}/writing-plugins.md">How to write one</a>` : "The guide for it is in Apple’s repository, which is private for now. It will be linked here when that opens."}</p></div></div></section></main>`,
});
